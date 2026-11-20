import { mockReportSources } from '../data/mockOverview'

export function useReportSources() {
  const { total, sources } = mockReportSources

  return {
    total,
    sources: sources.map((source) => ({
      ...source,
      percent: total > 0 ? Math.round((source.count / total) * 100) : 0,
    })),
  }
}