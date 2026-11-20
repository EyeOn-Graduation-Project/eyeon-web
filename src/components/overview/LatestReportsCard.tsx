import { Link } from 'react-router-dom'
import ArrowIcon from '../../assets/icons/arrow-right.svg?react'
import type { Report } from '../../types/report'
import ReportsTable from '../reports/ReportsTable'

type LatestReportsCardProps = {
  reports: Report[]
}

function LatestReportsCard({ reports }: LatestReportsCardProps) {
  return (
    <div className="min-w-0 flex-1 overflow-hidden rounded-[16px] border-[0.6px] border-border-light bg-white">
      <div className="flex h-[70.6px] items-center justify-between border-b-[0.6px] border-border-light px-6">
        <h2 className="text-h4 font-bold text-primary">أحدث البلاغات</h2>
        <Link
          to="/incoming-reports"
          className="flex items-center gap-2 text-body-s font-medium text-secondary transition-opacity hover:opacity-80"
        >
          <span>عرض الكل</span>
          <ArrowIcon className="h-auto w-[18px] shrink-0" />
        </Link>
      </div>

      <ReportsTable reports={reports} />
    </div>
  )
}

export default LatestReportsCard