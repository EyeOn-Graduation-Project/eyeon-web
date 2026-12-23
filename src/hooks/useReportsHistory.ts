import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { defaultDateRange } from '../config/reportFilters'
import { ApiError } from '../services/apiClient'
import { getArchivedReports } from '../services/reportsService'
import type { HistoryReportFilters, Report } from '../types/report'

const PAGE_SIZE = 6
const SEARCH_DELAY_MS = 400

type LoadResult = {
  key: string
  reports: Report[]
  total: number
  totalPages: number
  error: string | null
}

// copies the current params and sets/removes the given ones.
// an empty value, or 'all', means "no filter", so the key is removed from the url.
function withParams(prev: URLSearchParams, changes: Record<string, string | undefined>) {
  const next = new URLSearchParams(prev)
  for (const [key, value] of Object.entries(changes)) {
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
  }
  return next
}

export function useReportsHistory() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState<LoadResult | null>(null)

  // the filters live in the url
  const urlSearch = searchParams.get('search') ?? ''
  const source = (searchParams.get('source') ?? 'all') as HistoryReportFilters['source']
  const incidentType = searchParams.get('incidentType') ?? 'all'
  const resultFilter = (searchParams.get('result') ?? 'all') as HistoryReportFilters['result']
  const dateRange = (searchParams.get('dateRange') ??
    defaultDateRange) as HistoryReportFilters['dateRange']
  const page = Math.max(1, Number(searchParams.get('page')) || 1)

  // the text box has its own state so typing feels instant
  const [searchInput, setSearchInput] = useState(urlSearch)

  // wait until the user stops typing, then write the search to the url
  useEffect(() => {
    if (searchInput === urlSearch) return
    const timer = setTimeout(() => {
      setSearchParams((prev) => withParams(prev, { search: searchInput, page: undefined }), {
        replace: true,
      })
    }, SEARCH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [searchInput, urlSearch, setSearchParams])

  const apiFilters = useMemo<HistoryReportFilters>(
    () => ({ search: urlSearch, source, incidentType, result: resultFilter, dateRange }),
    [urlSearch, source, incidentType, resultFilter, dateRange],
  )
  const requestKey = JSON.stringify([apiFilters, page, reloadCount])

  useEffect(() => {
    let ignore = false

    getArchivedReports(apiFilters, page, PAGE_SIZE)
      .then((data) => {
        if (!ignore) setResult({ key: requestKey, ...data, error: null })
      })
      .catch((error: unknown) => {
        if (ignore) return
        const message =
          error instanceof ApiError ? error.message : 'تعذر تحميل السجل، حاول مرة أخرى.'
        setResult({ key: requestKey, reports: [], total: 0, totalPages: 1, error: message })
      })

    return () => {
      ignore = true
    }
  }, [apiFilters, page, requestKey])

  const current = result !== null && result.key === requestKey ? result : null

  const updateFilter = <K extends keyof HistoryReportFilters>(
    key: K,
    value: HistoryReportFilters[K],
  ) => {
    if (key === 'search') {
      setSearchInput(value as string)
      return
    }
    // a new filter always goes back to page 1
    setSearchParams((prev) => withParams(prev, { [key]: String(value), page: undefined }), {
      replace: true,
    })
  }

  const setPage = (nextPage: number) => {
    setSearchParams(
      (prev) => withParams(prev, { page: nextPage > 1 ? String(nextPage) : undefined }),
      { replace: true },
    )
  }

  return {
    reports: current?.reports ?? result?.reports ?? [],
    total: current?.total ?? result?.total ?? 0,
    page,
    totalPages: current?.totalPages ?? result?.totalPages ?? 1,
    filters: {
      search: searchInput,
      source,
      incidentType,
      result: resultFilter,
      dateRange,
    } as HistoryReportFilters,
    updateFilter,
    setPage,
    isLoading: current === null,
    error: current?.error ?? null,
    retry: () => setReloadCount((count) => count + 1),
  }
}