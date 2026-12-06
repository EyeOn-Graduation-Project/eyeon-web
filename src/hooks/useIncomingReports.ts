import { useMemo, useState } from 'react'
import { mockReports } from '../data/mockReports'
import { getStatusOverride } from '../data/reportOverrides'
import type { ReportFilters } from '../types/report'

const PAGE_SIZE = 6

const initialFilters: ReportFilters = {
  search: '',
  source: 'all',
  status: 'all',
  incidentType: 'all',
}

export function useIncomingReports() {
  const [filters, setFilters] = useState<ReportFilters>(initialFilters)
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const query = filters.search.trim().toLowerCase()

    return mockReports
      .map((report) => ({
        ...report,
        status: getStatusOverride(report.id) ?? report.status,
      }))
      .filter((report) => {
        // البلاغ اللي اتحسم بيروح للسجل
        if (report.status === 'confirmed' || report.status === 'fake') return false

        const matchesSearch =
          query === '' ||
          report.id.toLowerCase().includes(query) ||
          report.location.toLowerCase().includes(query)
        const matchesSource = filters.source === 'all' || report.source === filters.source
        const matchesStatus = filters.status === 'all' || report.status === filters.status
        const matchesIncident =
          filters.incidentType === 'all' || report.incidentType === filters.incidentType

        return matchesSearch && matchesSource && matchesStatus && matchesIncident
      })
  }, [filters])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const reports = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const updateFilter = <K extends keyof ReportFilters>(key: K, value: ReportFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
    setPage(1)
  }

  return { reports, total, page, totalPages, filters, updateFilter, setPage }
}