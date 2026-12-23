import { useEffect, useState } from 'react'
import { ApiError } from '../services/apiClient'
import { getOverview, type OverviewData } from '../services/overviewService'

type LoadResult = {
  key: number
  data: OverviewData | null
  error: string | null
}

export function useOverview() {
  const [reloadCount, setReloadCount] = useState(0)
  const [result, setResult] = useState<LoadResult | null>(null)

  useEffect(() => {
    let ignore = false

    getOverview()
      .then((data) => {
        if (!ignore) setResult({ key: reloadCount, data, error: null })
      })
      .catch((error: unknown) => {
        if (ignore) return
        const message =
          error instanceof ApiError ? error.message : 'تعذر تحميل النظرة العامة، حاول مرة أخرى.'
        setResult({ key: reloadCount, data: null, error: message })
      })

    return () => {
      ignore = true
    }
  }, [reloadCount])

  const current = result !== null && result.key === reloadCount ? result : null

  return {
    stats: result?.data?.stats ?? null,
    reportSources: result?.data?.reportSources ?? null,
    isLoading: current === null,
    error: current?.error ?? null,
    retry: () => setReloadCount((count) => count + 1),
  }
}