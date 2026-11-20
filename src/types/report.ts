import type { ReportSourceId } from './overview'

export type ReportStatus = 'new' | 'under_review'

export type Report = {
  id: string
  incidentType: string
  source: ReportSourceId
  location: string
  status: ReportStatus
  createdAt: string 
}