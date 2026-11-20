import type { Report } from '../../types/report'
import {
  incomingReportsColumns,
  incomingReportsGrid,
  incomingReportsMinWidth,
  reportsTableColumns,
  reportsTableGrid,
  reportsTableMinWidth,
} from '../../config/reportsTable'
import ReportRow from './ReportRow'

type ReportsTableProps = {
  reports: Report[]
  showDate?: boolean
  onView?: (id: string) => void
}

export default function ReportsTable({ reports, showDate = false, onView }: ReportsTableProps) {
  const columns = showDate ? incomingReportsColumns : reportsTableColumns
  const grid = showDate ? incomingReportsGrid : reportsTableGrid
  const minWidth = showDate ? incomingReportsMinWidth : reportsTableMinWidth

  return (
    <div className="overflow-x-auto">
      <div className={minWidth}>
        <div className={`${grid} bg-gray-soft py-4`}>
          {columns.map((column) => (
            <span key={column} className="text-button font-bold text-gray">
              {column}
            </span>
          ))}
          <span />
        </div>

        {reports.map((report) => (
          <ReportRow key={report.id} report={report} showDate={showDate} onView={onView} />
        ))}
      </div>
    </div>
  )
}