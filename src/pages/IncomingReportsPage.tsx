import IncomingReportsCard from '../components/reports/IncomingReportsCard'
import { useIncomingReports } from '../hooks/useIncomingReports'

function IncomingReportsPage() {
  const { reports, total, page, totalPages, filters, updateFilter, setPage } = useIncomingReports()

  return (
    <div className="max-w-[1062px]">
      <IncomingReportsCard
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

export default IncomingReportsPage