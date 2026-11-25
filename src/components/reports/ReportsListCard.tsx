import type { ReactNode } from 'react'
import ReportsTable from './ReportsTable'
import Pagination from '../ui/Pagination'
import EmptyState from '../ui/EmptyState'
import type { Report } from '../../types/report'

type ReportsListCardProps = {
  title: string
  filters: ReactNode
  reports: Report[]
  total: number
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

function ReportsListCard({
  title, filters, reports, total, page, totalPages, onPageChange,
}: ReportsListCardProps) {
  return (
    <section className="rounded-b-[16px] rounded-t-[4px] bg-white shadow-[0_2px_4px_rgba(0,0,0,0.08)]">
      <header className="flex h-[84px] items-center justify-between border-b-[0.6px] border-border-soft px-6">
        <h2 className="text-h4 font-bold text-primary">{title}</h2>
        {filters}
      </header>

      {total === 0 ? (
        <>
          <ReportsTable reports={[]} showDate />
          <div className="flex justify-center rounded-b-[16px] py-16">
            <EmptyState title="لا توجد بلاغات مطابقة" />
          </div>
        </>
      ) : (
        <>
          <ReportsTable reports={reports} showDate />
          <footer className="flex h-[84px] items-center justify-between rounded-b-[16px] border-t-[0.6px] border-border-soft px-6">
            <p className="text-[14px] font-medium text-gray">
              عرض {reports.length} من أصل {total} بلاغًا
            </p>
            <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
          </footer>
        </>
      )}
    </section>
  )
}

export default ReportsListCard