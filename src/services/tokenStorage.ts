const TOKEN_KEY = 'eyeon_token'

export function getToken(): string | null {
  try {
    return sessionStorage.getItem(TOKEN_KEY)
  } catch {
    // storage can be blocked by the browser, so we behave as if there is no token
    return null
  }
}

export function setToken(token: string): void {
  try {
    sessionStorage.setItem(TOKEN_KEY, token)
  } catch {
    // storage can be blocked by the browser, the user will just need to sign in again
  }
}

export function clearToken(): void {
  try {
    sessionStorage.removeItem(TOKEN_KEY)
  } catch {
    // nothing to clear if storage is blocked
  }
}

export function isAuthenticated(): boolean {
  return getToken() !== null
}