import { useMemo, useState } from 'react'
import { mockHistoryReports } from '../data/mockHistoryReports'
import { defaultDateRange } from '../config/reportFilters'
import { isInDateRange } from '../utils/dateRange'
import type { HistoryReportFilters } from '../types/report'

const PAGE_SIZE = 6

const initialFilters: HistoryReportFilters = {
  search: '',
  source: 'all',
  incidentType: 'all',
  result: 'all',
  dateRange: defaultDateRange,
}

export function useReportsHistory() {
  const [filters, setFilters] = useState<HistoryReportFilters>(initialFilters)
  const [page, setPage] = useState(1)
  const [now] = useState(() => new Date())

  const filtered = useMemo(() => {
    const query = filters.search.trim().toLowerCase()

    return mockHistoryReports.filter((report) => {
      const matchesSearch =
        query === '' ||
        report.id.toLowerCase().includes(query) ||
        report.location.toLowerCase().includes(query)
      const matchesSource = filters.source === 'all' || report.source === filters.source
      const matchesIncident =
        filters.incidentType === 'all' || report.incidentType === filters.incidentType
      const matchesResult = filters.result === 'all' || report.status === filters.result
      const matchesDate = isInDateRange(report.createdAt, filters.dateRange, now)

      return matchesSearch && matchesSource && matchesIncident && matchesResult && matchesDate
    })
  }, [filters, now])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const reports = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const updateFilter = <K extends keyof HistoryReportFilters>(
    key: K,
    value: HistoryReportFilters[K],
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
    setPage(1)
  }

  return { reports, total, page, totalPages, filters, updateFilter, setPage }
}