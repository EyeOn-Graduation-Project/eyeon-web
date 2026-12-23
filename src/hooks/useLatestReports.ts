import { useEffect, useState } from 'react'
import { ApiError } from '../services/apiClient'
import { getIncomingReports } from '../services/reportsService'
import type { Report, ReportFilters } from '../types/report'

const LATEST_COUNT = 6

// no filters: just the newest incoming reports
const noFilters: ReportFilters = {
  search: '',
  source: 'all',
  status: 'all',
  incidentType: 'all',
}

type LoadResult = {
  key: number
  reports: Report[]
  error: string | null
}

export function useLatestReports() {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState<LoadResult | null>(null)

  useEffect(() => {
    let ignore = false

    getIncomingReports(noFilters, 1, LATEST_COUNT)
      .then((data) => {
        if (!ignore) setResult({ key: reloadCount, reports: data.reports, error: null })
      })
      .catch((error: unknown) => {
        if (ignore) return
        const message =
          error instanceof ApiError ? error.message : 'تعذر تحميل أحدث البلاغات، حاول مرة أخرى.'
        setResult({ key: reloadCount, reports: [], error: message })
      })

    return () => {
      ignore = true
    }
  }, [reloadCount])

  const current = result !== null && result.key === reloadCount ? result : null

  return {
    reports: result?.reports ?? [],
    isLoading: current === null,
    error: current?.error ?? null,
    retry: () => setReloadCount((count) => count + 1),
  }
}