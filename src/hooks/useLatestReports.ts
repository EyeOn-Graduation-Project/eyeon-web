import { mockReports } from '../data/mockReports'

export function useLatestReports() {
  return mockReports.slice(0, 6)
}