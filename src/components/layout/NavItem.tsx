import { NavLink } from 'react-router-dom'
import type { NavItemConfig } from '../../config/navigation'

type NavItemProps = Omit<NavItemConfig, 'showBadge'> & {
  badge?: number
  forceActive?: boolean
}

function NavItem({ to, label, icon: Icon, badge, forceActive = false }: NavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex h-12 items-center gap-2.5 rounded-fig-s p-3 text-button font-bold transition-colors duration-200 ${
          isActive || forceActive
            ? 'bg-secondary text-white'
            : 'text-gray-light hover:bg-white/6 hover:text-white'
        }`
      }
    >
      <Icon className="size-6 shrink-0" />
      <span>{label}</span>
      {badge !== undefined && badge > 0 && (
        <span className="ms-auto flex size-6 items-center justify-center rounded-full bg-accent text-caption font-bold text-white">
          {badge}
        </span>
      )}
    </NavLink>
  )
}

export default NavItem