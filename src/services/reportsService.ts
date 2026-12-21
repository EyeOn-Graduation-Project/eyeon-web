import { incidentTypeApiByLabel, incidentTypeLabelByApi } from '../config/incidentTypes'
import type { PagedResult } from '../types/api'
import type { Report, ReportFilters } from '../types/report'
import { apiRequest } from './apiClient'

interface ApiReportItem {
  reportNumber: string
  incidentType: string
  source: string
  locationText: string
  status: string
  createdAt: string
}

const sourceToApi: Record<string, string> = { camera: 'Camera', citizen: 'Citizen' }
const statusToApi: Record<string, string> = { new: 'New', under_review: 'UnderReview' }

function toReport(item: ApiReportItem): Report {
  return {
    id: item.reportNumber,
    incidentType: incidentTypeLabelByApi[item.incidentType] ?? item.incidentType,
    source: item.source === 'Camera' ? 'camera' : 'citizen',
    location: item.locationText,
    status: item.status === 'UnderReview' ? 'under_review' : 'new',
    createdAt: item.createdAt,
  }
}

export async function getIncomingReports(filters: ReportFilters, page: number, pageSize: number) {
  const data = await apiRequest<PagedResult<ApiReportItem>>('/api/Report/get_incoming', {
    query: {
      page,
      pageSize,
      search: filters.search.trim().slice(0, 100),
      source: filters.source === 'all' ? undefined : sourceToApi[filters.source],
      incidentType:
        filters.incidentType === 'all' ? undefined : incidentTypeApiByLabel[filters.incidentType],
      status: filters.status === 'all' ? undefined : statusToApi[filters.status],
    },
  })

  return {
    reports: data.items.map(toReport),
    total: data.totalCount,
    totalPages: Math.max(1, data.totalPages),
  }
}