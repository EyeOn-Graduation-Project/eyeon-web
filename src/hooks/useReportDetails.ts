import { useMemo, useState } from 'react'
import { buildMockDetails, findMockReport } from '../data/mockReportDetails'
import type { HistoryReportStatus } from '../types/report'

export function useReportDetails(id: string | undefined) {
  const [decision, setDecision] = useState<HistoryReportStatus | null>(null)

  const details = useMemo(() => {
    const report = id ? findMockReport(id) : undefined
    return report ? buildMockDetails(report) : null
  }, [id])

  const status = decision ?? details?.status
  const isDecided = status === 'confirmed' || status === 'fake'

  return {
    details,
    status,
    isDecided,
    confirm: () => setDecision('confirmed'),
    markFake: () => setDecision('fake'),
  }
}