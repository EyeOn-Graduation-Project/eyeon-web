import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ApiError } from '../services/apiClient'
import { getIncomingReports } from '../services/reportsService'
import type { Report, ReportFilters } from '../types/report'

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

export function useIncomingReports() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState<LoadResult | null>(null)

  // the filters live in the url
  const urlSearch = searchParams.get('search') ?? ''
  const source = (searchParams.get('source') ?? 'all') as ReportFilters['source']
  const status = (searchParams.get('status') ?? 'all') as ReportFilters['status']
  const incidentType = searchParams.get('incidentType') ?? 'all'
  const page = Math.max(1, Number(searchParams.get('page')) || 1)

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

  const apiFilters = useMemo<ReportFilters>(
    () => ({ search: urlSearch, source, status, incidentType }),
    [urlSearch, source, status, incidentType],
  )
  const requestKey = JSON.stringify([apiFilters, page, reloadCount])

  useEffect(() => {
    let ignore = false

    getIncomingReports(apiFilters, page, PAGE_SIZE)
      .then((data) => {
        if (!ignore) setResult({ key: requestKey, ...data, error: null })
      })
      .catch((error: unknown) => {
        if (ignore) return
        const message =
          error instanceof ApiError ? error.message : 'تعذر تحميل البلاغات، حاول مرة أخرى.'
        setResult({ key: requestKey, reports: [], total: 0, totalPages: 1, error: message })
      })

    return () => {
      ignore = true
    }
  }, [apiFilters, page, requestKey])

  const current = result !== null && result.key === requestKey ? result : null

  const updateFilter = <K extends keyof ReportFilters>(key: K, value: ReportFilters[K]) => {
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
    filters: { search: searchInput, source, status, incidentType } as ReportFilters,
    updateFilter,
    setPage,
    isLoading: current === null,
    error: current?.error ?? null,
    retry: () => setReloadCount((count) => count + 1),
  }
}