import type { ComponentType, SVGProps } from 'react'
import type { StatTone } from '../../config/statCards'

type StatCardProps = {
  title: string
  value: number
  note: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  tone: StatTone
}

const toneStyles: Record<StatTone, string> = {
  neutral: 'bg-prime-light text-primary',
  info: 'bg-secondary-soft text-secondary',
  warning: 'bg-accent-light text-accent',
  success: 'bg-success-light text-success',
}

function StatCard({ title, value, note, icon: Icon, tone }: StatCardProps) {
  return (
    <div className="flex rounded-[16px] border-[0.6px] border-border-light bg-white p-6 hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
       <div className="flex items-center gap-3">
        <div
          className={`flex size-11 shrink-0 items-center justify-center rounded-[8px] ${toneStyles[tone]}`}
        >
          <Icon className="size-6" />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-body-s font-bold text-gray-dark">{title}</span>
          <span className="text-h4 font-bold text-primary">{value}</span>
          <span className="text-body-s font-medium text-gray">{note}</span>
        </div>
      </div>
    </div>
  )
}

export default StatCard