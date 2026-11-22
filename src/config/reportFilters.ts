import { reportSourcesConfig } from './reportSources'
import { reportStatusConfig } from './reportStatus'
import type { FilterOption } from '../types/filters'
import type { ReportStatus } from '../types/report'
import type { ReportSourceId } from '../types/overview'

export const searchPlaceholder = 'ابحث برقم البلاغ أو الموقع'
export const allIncidentsLabel = 'كل أنواع الوقائع'

export const sourceFilterOptions: FilterOption<ReportSourceId | 'all'>[] = [
  { value: 'all', label: 'كل المصادر' },
  ...(Object.keys(reportSourcesConfig) as ReportSourceId[]).map((id) => ({
    value: id,
    label: reportSourcesConfig[id].label,
  })),
]

export const statusFilterOptions: FilterOption<ReportStatus | 'all'>[] = [
  { value: 'all', label: 'كل الحالات' },
  ...(Object.keys(reportStatusConfig) as ReportStatus[]).map((id) => ({
    value: id,
    label: reportStatusConfig[id].label,
  })),
]

export const dateFilterLabel = 'اليوم'