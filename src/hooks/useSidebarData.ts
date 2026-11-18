import { mockCurrentUser, mockIncomingReportsCount } from '../data/mockUser'

export function useSidebarData() {
  return {
    user: mockCurrentUser,
    incomingCount: mockIncomingReportsCount,
  }
}