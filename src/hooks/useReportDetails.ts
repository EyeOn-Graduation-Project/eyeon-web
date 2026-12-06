import { useEffect, useMemo, useState } from 'react'
import { buildMockDetails, findMockReport } from '../data/mockReportDetails'
import { getStatusOverride, setStatusOverride } from '../data/reportOverrides'
import type { HistoryReportStatus, ReportStatus } from '../types/report'

export function useReportDetails(id: string | undefined) {
  const [decisionState, setDecisionState] = useState<{
    id: string
    value: HistoryReportStatus
  } | null>(null)

  const details = useMemo(() => {
    const report = id ? findMockReport(id) : undefined
    if (!report) return null
    const override = getStatusOverride(report.id)
    return buildMockDetails({ ...report, status: override ?? report.status })
       // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  useEffect(() => {
    if (id && details?.status === 'new') setStatusOverride(id, 'under_review')
  }, [id, details?.status])

  const decision =
    decisionState && decisionState.id === id ? decisionState.value : null

  const status: ReportStatus | undefined = decision ?? details?.status
  const isDecided = status === 'confirmed' || status === 'fake'

  const decide = (value: HistoryReportStatus) => {
    if (!id) return
    setStatusOverride(id, value)
    setDecisionState({ id, value })
  }

  return {
    details,
    status,
    isDecided,
    confirm: () => decide('confirmed'),
    markFake: () => decide('fake'),
  }
}