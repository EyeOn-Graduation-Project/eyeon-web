import type { DateRangeId } from '../types/filters'

const rangeDays: Record<DateRangeId, number> = {
  today: 1,
  last7: 7,
  last30: 30,
}

export function isInDateRange(iso: string, range: DateRangeId, now: Date): boolean {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  start.setDate(start.getDate() - (rangeDays[range] - 1))
  return new Date(iso) >= start
}