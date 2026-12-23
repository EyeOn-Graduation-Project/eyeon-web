import type { OverviewStat, ReportSourceStat } from '../types/overview'
import { getCairoDateRange } from '../utils/cairoDates'
import { apiRequest } from './apiClient'

interface ApiOverview {
  totalToday: number
  newCount: number
  underReviewCount: number
  confirmedToday: number
  rejectedToday: number
  yesterdayTotal: number
  changePercent: number | null
  sources: {
    cameraCount: number
    citizenCount: number
    cameraPercent: number
    citizenPercent: number
  }
}

export type OverviewData = {
  stats: OverviewStat[]
  reportSources: {
    total: number
    sources: (ReportSourceStat & { percent: number })[]
  }
}

// 18 -> "+18% عن أمس"
function toChangeNote(changePercent: number | null | undefined): string {
  if (changePercent == null) return 'لا توجد بيانات لأمس'
  const rounded = Math.round(changePercent)
  const sign = rounded > 0 ? '+' : ''
  return `${sign}${rounded}% عن أمس`
}

export async function getOverview(): Promise<OverviewData> {
  // the overview page always shows "today" (Cairo time)
  const { from, to } = getCairoDateRange('today')

  const data = await apiRequest<ApiOverview>('/api/Report/get_overview', {
    query: { from, to },
  })

  return {
    stats: [
      { id: 'total', value: data.totalToday, note: toChangeNote(data.changePercent) },
      { id: 'new', value: data.newCount, note: 'تحتاج إلى المراجعة' },
      { id: 'review', value: data.underReviewCount, note: 'لم يتم التأكيد بعد' },
      { id: 'confirmed', value: data.confirmedToday, note: 'خلال اليوم' },
    ],
    reportSources: {
      total: data.sources.cameraCount + data.sources.citizenCount,
      sources: [
        {
          id: 'camera',
          count: data.sources.cameraCount,
          percent: Math.round(data.sources.cameraPercent),
        },
        {
          id: 'citizen',
          count: data.sources.citizenCount,
          percent: Math.round(data.sources.citizenPercent),
        },
      ],
    },
  }
}