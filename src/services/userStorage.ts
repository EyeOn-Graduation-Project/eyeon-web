const USER_NAME_KEY = 'eyeon_user_name'

export function getUserName(): string | null {
  try {
    return sessionStorage.getItem(USER_NAME_KEY)
  } catch {
    // storage can be blocked by the browser, so we behave as if there is no name
    return null
  }
}

export function setUserName(name: string): void {
  try {
    sessionStorage.setItem(USER_NAME_KEY, name)
  } catch {
    // the sidebar will just show a default name
  }
}

export function clearUserName(): void {
  try {
    sessionStorage.removeItem(USER_NAME_KEY)
  } catch {
    // nothing to clear if storage is blocked
  }
}