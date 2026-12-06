import type { ComponentType, SVGProps } from 'react'
import OverviewIcon from '../assets/icons/category.svg?react'
import ReportsIcon from '../assets/icons/monitor.svg?react'
import HistoryIcon from '../assets/icons/clock.svg?react'

export type NavItemConfig = {
  to: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  showBadge?: boolean
}

export const navItems: NavItemConfig[] = [
  { to: '/overview', label: 'نظرة عامة', icon: OverviewIcon },
  { to: '/incoming-reports', label: 'البلاغات الواردة', icon: ReportsIcon, showBadge: true },
  { to: '/reports-history', label: 'سجل البلاغات', icon: HistoryIcon },
]

export const pageHeaders: Record<string, { title: string; subtitle: string }> = {
  '/overview': { title: 'نظرة عامة', subtitle: 'ملخص حالة البلاغات والأداء اليومي' },
  '/incoming-reports': { title: 'البلاغات الواردة', subtitle: 'مراجعة وفرز البلاغات الجديدة' },
'/reports-history': { title: 'سجل البلاغات', subtitle: 'البلاغات التي تمت مراجعتها سابقًا' },
}


export const reportDetailsHeader = {
  title: 'تفاصيل البلاغ',
  subtitle: 'مراجعة بيانات الواقعة واتخاذ القرار',
}