import { reportSourcesConfig, type SourceTone } from '../../config/reportSources'
import type { ReportSourceId } from '../../types/overview'

type ReportSourcesCardProps = {
  total: number
  sources: { id: ReportSourceId; count: number; percent: number }[]
}

const toneStyles: Record<SourceTone, { bar: string; text: string; iconBox: string }> = {
  secondary: { bar: 'bg-secondary', text: 'text-secondary', iconBox: 'bg-secondary-soft' },
  accent: { bar: 'bg-accent', text: 'text-accent', iconBox: 'bg-accent-light' },
}

function ReportSourcesCard({ total, sources }: ReportSourcesCardProps) {
  return (
    <div className="flex w-[218px] shrink-0 flex-col gap-8 rounded-[16px] border-[0.6px] border-border-light bg-white px-[18px] py-5">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-0.5">
          <h2 className="text-button font-bold text-primary">مصادر البلاغات</h2>
          <p className="text-body-s font-medium text-gray">{total} بلاغًا</p>
        </div>
        <span className="text-body-s font-medium text-secondary">اليوم</span>
      </div>

      <div className="flex h-2 overflow-hidden rounded-full">
        {sources.map(({ id, percent }) => (
          <div
            key={id}
            className={toneStyles[reportSourcesConfig[id].tone].bar}
            style={{ width: `${percent}%` }}
          />
        ))}
      </div>

      <div className="flex flex-col gap-6">
        {sources.map(({ id, count, percent }) => {
          const { label, icon: Icon, tone } = reportSourcesConfig[id]
          const styles = toneStyles[tone]

          return (
            <div key={id} className="flex items-start justify-between">
              <div className="flex items-start gap-2">
                <div
                  className={`flex size-6 shrink-0 items-center justify-center rounded-[4px] ${styles.iconBox} ${styles.text}`}
                >
                  <Icon className="size-4" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-body-s font-bold text-gray-dark">{label}</span>
                  <span className="text-body-s font-medium text-gray">{count} بلاغًا</span>
                </div>
              </div>
              <span dir="ltr" className={`text-body-s font-medium ${styles.text}`}>
                {percent} %
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ReportSourcesCard