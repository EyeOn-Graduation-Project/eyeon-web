import { mockUnreadNotificationsCount } from '../data/mockNotifications'

export function useNotifications() {
  return { unreadCount: mockUnreadNotificationsCount }
}