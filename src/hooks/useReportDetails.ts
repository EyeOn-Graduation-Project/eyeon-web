import { useEffect, useState } from 'react'
import { ApiError } from '../services/apiClient'
import { getReportDetails, sendDecision } from '../services/reportsService'
import type { HistoryReportStatus, ReportStatus } from '../types/report'
import type { ReportDetails } from '../types/reportDetails'

type LoadResult = {
  key: string
  details: ReportDetails | null
  error: string | null
}

export function useReportDetails(id: string | undefined) {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState<LoadResult | null>(null)
  const [decisionState, setDecisionState] = useState<{
    id: string
    value: HistoryReportStatus
  } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [decisionError, setDecisionError] = useState<string | null>(null)

  const requestKey = `${id ?? ''}|${reloadCount}`

  useEffect(() => {
    if (!id) return
    let ignore = false

    getReportDetails(id)
      .then((details) => {
        if (!ignore) setResult({ key: requestKey, details, error: null })
      })
      .catch((error: unknown) => {
        if (ignore) return
        // 404 means "not found": the page shows its own message
        if (error instanceof ApiError && error.status === 404) {
          setResult({ key: requestKey, details: null, error: null })
          return
        }
        const message =
          error instanceof ApiError ? error.message : 'تعذر تحميل تفاصيل البلاغ، حاول مرة أخرى.'
        setResult({ key: requestKey, details: null, error: message })
      })

    return () => {
      ignore = true
    }
  }, [id, requestKey])

  const current = result !== null && result.key === requestKey ? result : null
  const details = current?.details ?? null

  const decision = decisionState && decisionState.id === id ? decisionState.value : null
  const status: ReportStatus | undefined = decision ?? details?.status
  const isDecided = status === 'confirmed' || status === 'fake'

  const decide = async (value: HistoryReportStatus) => {
    if (!id || isSubmitting) return

    setIsSubmitting(true)
    setDecisionError(null)
    try {
      await sendDecision(id, value === 'confirmed' ? 'Confirmed' : 'Rejected')
      setDecisionState({ id, value })
    } catch (error) {
      setDecisionError(
        error instanceof ApiError ? error.message : 'تعذر تسجيل القرار، حاول مرة أخرى.',
      )
      // 409 means the report was already decided, so load its real status again
      if (error instanceof ApiError && error.status === 409) {
        setReloadCount((count) => count + 1)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    details,
    status,
    isDecided,
    isLoading: id !== undefined && current === null,
    error: current?.error ?? null,
    retry: () => setReloadCount((count) => count + 1),
    isSubmitting,
    decisionError,
    confirm: () => decide('confirmed'),
    markFake: () => decide('fake'),
  }
}