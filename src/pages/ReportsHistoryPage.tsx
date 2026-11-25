import ReportsHistoryCard from '../components/reports/ReportsHistoryCard'
import { useReportsHistory } from '../hooks/useReportsHistory'

function ReportsHistoryPage() {
  const { reports, total, page, totalPages, filters, updateFilter, setPage } = useReportsHistory()

  return (
    <div className="max-w-[1062px]">
      <ReportsHistoryCard
        reports={reports}
        total={total}
        page={page}
        totalPages={totalPages}
        filters={filters}
        onFilterChange={updateFilter}
        onPageChange={setPage}
      />
    </div>
  )
}

export default ReportsHistoryPage