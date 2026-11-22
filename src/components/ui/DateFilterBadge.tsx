import CalendarIcon from '../../assets/icons/calendar.svg?react'

type DateFilterBadgeProps = {
  label: string
  className?: string
}

function DateFilterBadge({ label, className = '' }: DateFilterBadgeProps) {
  return (
    <div
      className={`flex items-center justify-between gap-2.5 rounded-[8px] border border-border-soft bg-white px-3 py-2 text-button font-bold leading-[17px] text-gray-dark ${className}`}
    >
      <CalendarIcon className="size-4 shrink-0" />
      <span>{label}</span>
      
    </div>
  )
}

export default DateFilterBadge