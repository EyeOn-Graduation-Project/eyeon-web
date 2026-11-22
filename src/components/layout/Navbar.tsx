import CalendarIcon from '../../assets/icons/calendar.svg?react'
import { formatFullDate } from '../../utils/formatDateTime'

type NavbarProps = {
  title: string
  subtitle: string
}

function Navbar({ title, subtitle }: NavbarProps) {
  return (
    <header className="flex h-[103px] shrink-0 items-center justify-between bg-white px-[60px] shadow-[0_1px_1px_rgba(0,0,0,0.08)]">
      <div className="flex flex-col gap-1">
        <h1 className="text-h3 font-bold text-primary">{title}</h1>
        <p className="whitespace-nowrap text-caption font-medium text-gray">{subtitle}</p>
      </div>

      <div className="flex items-center gap-2 text-caption font-medium text-gray">
        <CalendarIcon className="size-4" />
        <span>{formatFullDate(new Date())}</span>
      </div>
    </header>
  )
}

export default Navbar