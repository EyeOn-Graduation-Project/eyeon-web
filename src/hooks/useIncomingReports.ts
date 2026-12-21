import { useEffect, useMemo, useState } from 'react'
import { ApiError } from '../services/apiClient'
import { getIncomingReports } from '../services/reportsService'
import type { Report, ReportFilters } from '../types/report'

const PAGE_SIZE = 6
const SEARCH_DELAY_MS = 400

const initialFilters: ReportFilters = {
  search: '',
  source: 'all',
  status: 'all',
  incidentType: 'all',
}

type LoadResult = {
  key: string
  reports: Report[]
  total: number
  totalPages: number
  error: string | null
}

export function useIncomingReports() {
  const [filters, setFilters] = useState<ReportFilters>(initialFilters)
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [page, setPage] = useState(1)
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState<LoadResult | null>(null)

  // wait until the user stops typing before asking the server
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(filters.search), SEARCH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [filters.search])

  const apiFilters = useMemo(
    () => ({ ...filters, search: debouncedSearch }),
    [filters, debouncedSearch],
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
    setFilters((prev) => ({ ...prev, [key]: value }))
    setPage(1)
  }

  return {
    reports: current?.reports ?? result?.reports ?? [],
    total: current?.total ?? result?.total ?? 0,
    page,
    totalPages: current?.totalPages ?? result?.totalPages ?? 1,
    filters,
    updateFilter,
    setPage,
    isLoading: current === null,
    error: current?.error ?? null,
    retry: () => setReloadCount((count) => count + 1),
  }
}