import WarningIcon from '../../assets/icons/warning.svg?react'

export default function PriorityBadge() {
  return (
    <span className="flex items-center gap-2.5 rounded-fig-s bg-accent-light px-3 py-2 text-button font-medium text-accent">
      <span>أولوية مرتفعة</span>
      <WarningIcon className="size-4" />
    </span>
  )
}