export type StatId = 'total' | 'new' | 'review' | 'confirmed'

export type OverviewStat = {
  id: StatId
  value: number
  note: string
}