import type { ReportStatus } from '../types/report'

export type StatusTone = 'info' | 'warning'

export const reportStatusConfig: Record<ReportStatus, { label: string; tone: StatusTone }> = {
  new: { label: 'جديد', tone: 'info' },
  under_review: { label: 'قيد المراجعة', tone: 'warning' },
}