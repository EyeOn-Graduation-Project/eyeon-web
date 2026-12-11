import { mockReports } from '../data/mockReports'
import { getStatusOverride } from '../data/reportOverrides'

export function useLatestReports() {
  return mockReports
    .map((report) => ({
      ...report,
      status: getStatusOverride(report.id) ?? report.status,
    }))
    .filter((report) => report.status !== 'confirmed' && report.status !== 'fake')
    .slice(0, 6)
}