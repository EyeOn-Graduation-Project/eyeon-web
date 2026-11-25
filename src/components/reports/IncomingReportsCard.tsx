import ReportsListCard from './ReportsListCard'
import ReportsFilters from './ReportsFilters'
import type { Report, ReportFilters } from '../../types/report'

type IncomingReportsCardProps = {
  reports: Report[]
  total: number
  page: number
  totalPages: number
  filters: ReportFilters
  onFilterChange: <K extends keyof ReportFilters>(key: K, value: ReportFilters[K]) => void
  onPageChange: (page: number) => void
}

function IncomingReportsCard({
  filters, onFilterChange, ...listProps
}: IncomingReportsCardProps) {
  return (
    <ReportsListCard
      title="قائمة البلاغات الواردة"
      filters={<ReportsFilters filters={filters} onFilterChange={onFilterChange} />}
      {...listProps}
    />
  )
}

export default IncomingReportsCard