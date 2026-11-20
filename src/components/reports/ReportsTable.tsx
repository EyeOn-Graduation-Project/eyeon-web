import { reportsTableColumns, reportsTableGrid } from '../../config/reportsTable'
import type { Report } from '../../types/report'
import ReportRow from './ReportRow'

type ReportsTableProps = {
  reports: Report[]
  onView?: (id: string) => void
}

function ReportsTable({ reports, onView }: ReportsTableProps) {
  return (
    <div>
      <div className={`${reportsTableGrid} bg-gray-soft py-4`}>
         {reportsTableColumns.map((column) => (
          <span key={column} className="text-button font-bold text-gray">
            {column}
          </span>
        ))}
        <span />
      </div>

      {reports.map((report) => (
        <ReportRow key={report.id} report={report} onView={onView} />
      ))}
    </div>
  )
}

export default ReportsTable