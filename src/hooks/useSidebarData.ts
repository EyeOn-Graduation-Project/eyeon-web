import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { getNewReportsCount } from '../services/reportsService'
import { mockCurrentUser } from '../data/mockUser'

export function useSidebarData() {
  const { pathname } = useLocation()
  const [incomingCount, setIncomingCount] = useState<number | undefined>(undefined)

  // the sidebar stays on screen while the pages change, so we refresh the count on every navigation
  useEffect(() => {
    let ignore = false

    getNewReportsCount()
      .then((count) => {
        if (!ignore) setIncomingCount(count)
      })
      .catch(() => {
        // the badge is not critical: keep the last known count if the request fails
      })

    return () => {
      ignore = true
    }
  }, [pathname])

  return {
    user: mockCurrentUser,
    incomingCount,
  }
}