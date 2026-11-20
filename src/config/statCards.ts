import type { ComponentType, SVGProps } from 'react'
import type { StatId } from '../types/overview'
import DocumentIcon from '../assets/icons/document.svg?react'
import BellIcon from '../assets/icons/bell.svg?react'
import ClockIcon from '../assets/icons/clock.svg?react'
import CheckIcon from '../assets/icons/check.svg?react'

export type StatTone = 'neutral' | 'info' | 'warning' | 'success'

type StatCardConfig = {
  title: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  tone: StatTone
}

export const statCardsConfig: Record<StatId, StatCardConfig> = {
  total: { title: 'إجمالي البلاغات اليوم', icon: DocumentIcon, tone: 'neutral' },
  new: { title: 'بلاغات جديدة', icon: BellIcon, tone: 'info' },
  review: { title: 'قيد المراجعة', icon: ClockIcon, tone: 'warning' },
  confirmed: { title: 'حوادث مؤكدة', icon: CheckIcon, tone: 'success' },
}