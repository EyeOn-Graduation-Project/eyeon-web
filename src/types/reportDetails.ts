import type { Report } from './report'


export type ReportDetails = Report & {
  coordinates: string
  description: string
  priority?: 'high'
  // Camera report
  cameraId?: string
  confidence?: number 
  detectionStartedAt?: string
  analysisSeconds?: number
  // user report
  reporterName?: string
  reporterPhone?: string
}