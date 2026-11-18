import BellIcon from '../../assets/icons/bell.svg?react'

type NavbarProps = {
  title: string
  subtitle: string
  hasUnread?: boolean
}

function Navbar({ title, subtitle, hasUnread = true }: NavbarProps) {
  return (
    <header className="flex h-[103px] shrink-0 items-center justify-between bg-white px-[60px] shadow-[0_1px_1px_rgba(0,0,0,0.08)]">
      <div className="flex flex-col gap-1">
         <h1 className="text-h3 font-bold text-primary">{title}</h1>
         <p className="whitespace-nowrap text-caption font-medium text-gray">{subtitle}</p>
      </div>

      <button
        type="button"
        aria-label="الإشعارات"
        className="relative flex size-[50px] items-center justify-center rounded-[16px] bg-prime-light text-primary"
      >
        <BellIcon className="size-6" />
        {hasUnread && (
          <span className="absolute left-[14.5px] top-[11.5px] box-border size-2 rounded-full border border-white bg-accent" />
        )}
      </button>
    </header>
  )
}

export default Navbar