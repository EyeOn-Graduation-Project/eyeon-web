import { reportStatusConfig, type StatusTone } from '../../config/reportStatus'
import type { ReportStatus } from '../../types/report'

type StatusBadgeProps = {
  status: ReportStatus
}

const toneStyles: Record<StatusTone, { badge: string; dot: string }> = {
  info: { badge: 'bg-secondary-soft text-secondary', dot: 'bg-secondary' },
  warning: { badge: 'bg-accent-light text-accent', dot: 'bg-accent' },
  success: { badge: 'bg-success-light text-success-text', dot: 'bg-success-text' },
  neutral: { badge: 'bg-prime-light text-gray', dot: 'bg-gray' },
}

function StatusBadge({ status }: StatusBadgeProps) {
  const { label, tone } = reportStatusConfig[status]
  const styles = toneStyles[tone]

  return (
    <span className={`inline-flex h-[31px] items-center gap-2.5 rounded-full px-3 text-caption font-medium ${styles.badge}`} >
      <span className={`size-1.5 rounded-full ${styles.dot}`} />
      {label}
    </span>
  )
}

export default StatusBadge