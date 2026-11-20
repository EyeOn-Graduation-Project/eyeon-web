export type StatId = 'total' | 'new' | 'review' | 'confirmed'

export type OverviewStat = {
  id: StatId
  value: number
  note: string
}

export type ReportSourceId = 'camera' | 'citizen'

export type ReportSourceStat = {
  id: ReportSourceId
  count: number
}

export type ReportSourcesSummary = {
  total: number
  sources: ReportSourceStat[]
}