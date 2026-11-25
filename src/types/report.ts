import type { ReportSourceId } from './overview'
import type { DateRangeId } from './filters'

export type IncomingReportStatus = 'new' | 'under_review'
export type HistoryReportStatus = 'confirmed' | 'fake'
export type ReportStatus = IncomingReportStatus | HistoryReportStatus

export type Report = {
  id: string
  incidentType: string
  source: ReportSourceId
  location: string
  status: ReportStatus
  createdAt: string
}

export type ReportFilters = {
  search: string
  source: ReportSourceId | 'all'
  status: IncomingReportStatus | 'all'
  incidentType: string | 'all'
}

export type HistoryReportFilters = {
  search: string
  source: ReportSourceId | 'all'
  incidentType: string | 'all'
  result: HistoryReportStatus | 'all'
  dateRange: DateRangeId
}