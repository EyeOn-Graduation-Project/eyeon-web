import IncomingReportsCard from '../components/reports/IncomingReportsCard'
import { useIncomingReports } from '../hooks/useIncomingReports'

export default function IncomingReportsPage() {
  const { reports, total, page, totalPages, setPage } = useIncomingReports()

  return (
    <div className="max-w-[1062px]">
      <IncomingReportsCard
        reports={reports}
        total={total}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  )
}