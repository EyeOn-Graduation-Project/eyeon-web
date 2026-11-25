import { reportSourcesConfig } from './reportSources'
import { reportStatusConfig } from './reportStatus'
import type { DateRangeId, FilterOption } from '../types/filters'
import type { HistoryReportStatus, IncomingReportStatus } from '../types/report'
import type { ReportSourceId } from '../types/overview'

export const searchPlaceholder = 'ابحث برقم البلاغ أو الموقع'
export const allIncidentsLabel = 'كل أنواع الوقائع'

const incomingStatuses: IncomingReportStatus[] = ['new', 'under_review']
const historyResults: HistoryReportStatus[] = ['confirmed', 'fake']

export const sourceFilterOptions: FilterOption<ReportSourceId | 'all'>[] = [
  { value: 'all', label: 'كل المصادر' },
  ...(Object.keys(reportSourcesConfig) as ReportSourceId[]).map((id) => ({
    value: id,
    label: reportSourcesConfig[id].label,
  })),
]

export const statusFilterOptions: FilterOption<IncomingReportStatus | 'all'>[] = [
  { value: 'all', label: 'كل الحالات' },
  ...incomingStatuses.map((id) => ({ value: id, label: reportStatusConfig[id].label })),
]

export const resultFilterOptions: FilterOption<HistoryReportStatus | 'all'>[] = [
  { value: 'all', label: 'كل النتائج' },
  ...historyResults.map((id) => ({ value: id, label: reportStatusConfig[id].label })),
]

// صفحة الواردة: بادج ثابت
export const dateFilterLabel = 'اليوم'


export const dateRangeOptions: FilterOption<DateRangeId>[] = [
  { value: 'today', label: 'اليوم' },
  { value: 'last7', label: 'آخر 7 أيام' },
  { value: 'last30', label: 'آخر 30 يومًا' },
]
export const defaultDateRange: DateRangeId = 'last7'