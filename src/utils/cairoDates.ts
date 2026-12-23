import type { DateRangeId } from '../types/filters'

const cairoDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Cairo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

// how many days to go back from today (today counts as one day)
const daysBack: Record<DateRangeId, number> = {
  today: 0,
  last7: 6,
  last30: 29,
}

export function getCairoDateRange(range: DateRangeId, now: Date = new Date()) {
  const to = cairoDateFormatter.format(now)


  const start = new Date(`${to}T00:00:00Z`)
  start.setUTCDate(start.getUTCDate() - (daysBack[range] ?? daysBack.last7))

  return { from: start.toISOString().slice(0, 10), to }
}