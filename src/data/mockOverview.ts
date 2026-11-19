import type { OverviewStat } from '../types/overview'

export const mockOverviewStats: OverviewStat[] = [
  { id: 'total', value: 128, note: '+12% عن أمس' },
  { id: 'new', value: 24, note: 'تحتاج إلى المراجعة' },
  { id: 'review', value: 11, note: 'لم يتم التأكيد بعد' },
  { id: 'confirmed', value: 37, note: 'خلال اليوم' },
]