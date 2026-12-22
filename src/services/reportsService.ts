import { incidentTypeApiByLabel, incidentTypeLabelByApi } from '../config/incidentTypes'
import type { PagedResult } from '../types/api'
import type { Report, ReportFilters, ReportStatus } from '../types/report'
import type { ReportDetails } from '../types/reportDetails'
import { apiRequest } from './apiClient'

interface ApiReportItem {
  reportNumber: string
  incidentType: string
  source: string
  locationText: string
  status: string
  createdAt: string
}

interface ApiReportDetails {
  reportNumber: string
  incidentType: string
  source: string
  status: string
  latitude: number
  longitude: number
  locationText: string
  description: string | null
  occurredAt: string
  createdAt: string
  reviewedAt: string | null
  reviewerName: string | null
  axis: string | null
  priority: string | null
  cameraCode: string | null
  confidenceScore: number | null
  detectionStartedAt: string | null
  analysisDurationSeconds: number | null
  media: unknown[]
  reporterName: string | null
  reporterPhone: string | null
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

function toUiStatus(status: string): ReportStatus {
  if (status === 'Confirmed') return 'confirmed'
  if (status === 'Rejected') return 'fake'
  // a New report is moved to UnderReview by the server as soon as its details are opened
  return 'under_review'
}

function toReportDetails(data: ApiReportDetails): ReportDetails {
  return {
    id: data.reportNumber,
    incidentType: incidentTypeLabelByApi[data.incidentType] ?? data.incidentType,
    source: data.source === 'Camera' ? 'camera' : 'citizen',
    location: data.locationText,
    status: toUiStatus(data.status),
    createdAt: data.createdAt,
    coordinates: `${data.latitude}, ${data.longitude}`,
    description: data.description ?? '',
   
    media: {},
    priority: data.priority === 'High' ? 'high' : undefined,
    cameraId: data.cameraCode ?? undefined,
    confidence: data.confidenceScore ?? undefined,
    detectionStartedAt: data.detectionStartedAt ?? undefined,
    analysisSeconds: data.analysisDurationSeconds ?? undefined,
    reporterName: data.reporterName ?? undefined,
    reporterPhone: data.reporterPhone ?? undefined,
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

// WARNING: opening a New report moves it to UnderReview on the server
export async function getReportDetails(reportNumber: string): Promise<ReportDetails> {
  const data = await apiRequest<ApiReportDetails>('/api/Report/get_details', {
    query: { reportNumber },
  })
  return toReportDetails(data)
}

export async function sendDecision(reportNumber: string, decision: 'Confirmed' | 'Rejected') {
  await apiRequest<unknown>('/api/Report/decision', {
    method: 'POST',
    body: { reportNumber, decision },
  })
}