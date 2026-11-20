import type { OverviewStat, ReportSourcesSummary } from '../types/overview'

export const mockOverviewStats: OverviewStat[] = [
  { id: 'total', value: 128, note: '+12% عن أمس' },
  { id: 'new', value: 24, note: 'تحتاج إلى المراجعة' },
  { id: 'review', value: 11, note: 'لم يتم التأكيد بعد' },
  { id: 'confirmed', value: 37, note: 'خلال اليوم' },
]

export const mockReportSources: ReportSourcesSummary = {
  total: 128,
  sources: [
    { id: 'camera', count: 79 },
    { id: 'citizen', count: 49 },
  ],
}