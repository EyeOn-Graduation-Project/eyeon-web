import ReportsListCard from './ReportsListCard'
import ReportsHistoryFilters from './ReportsHistoryFilters'
import type { HistoryReportFilters, Report } from '../../types/report'

type ReportsHistoryCardProps = {
  reports: Report[]
  total: number
  page: number
  totalPages: number
  filters: HistoryReportFilters
  onFilterChange: <K extends keyof HistoryReportFilters>(
    key: K,
    value: HistoryReportFilters[K],
  ) => void
  onPageChange: (page: number) => void
}

function ReportsHistoryCard({
  filters, onFilterChange, ...listProps
}: ReportsHistoryCardProps) {
  return (
    <ReportsListCard
      title="البلاغات المُراجعة"
      filters={<ReportsHistoryFilters filters={filters} onFilterChange={onFilterChange} />}
      {...listProps}
    />
  )
}

export default ReportsHistoryCard