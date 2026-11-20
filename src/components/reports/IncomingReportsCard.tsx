import type { Report } from '../../types/report'
import Pagination from '../ui/Pagination'
import ReportsTable from './ReportsTable'

type IncomingReportsCardProps = {
  reports: Report[]
  total: number
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function IncomingReportsCard({
  reports,
  total,
  page,
  totalPages,
  onPageChange,
}: IncomingReportsCardProps) {
  return (
    <section className="rounded-b-[16px] rounded-t-[4px] bg-white shadow-[0_2px_4px_rgba(0,0,0,0.08)]">
      <header className="flex h-[84px] items-center rounded-t-[4px] border-b-[0.6px] border-border-soft px-6">
        <h2 className="text-h4 font-bold text-primary">قائمة البلاغات الواردة</h2>
        {/* الفلاتر هتتضاف هنا في الخطوة 4 */}
      </header>

      <ReportsTable reports={reports} showDate />

      <footer className="flex h-[84px] items-center justify-between rounded-b-[16px] border-t-[0.6px] border-border-soft px-6">
        <p className="text-[14px] font-medium text-gray">
          عرض {reports.length} من أصل {total} بلاغًا
        </p>
        <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
      </footer>
    </section>
  )
}