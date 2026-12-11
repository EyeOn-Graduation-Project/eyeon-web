const TOKEN_KEY = 'eyeon_token'

export function getToken(): string | null {
  try {
    return sessionStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function saveToken(token: string) {
  try {
    sessionStorage.setItem(TOKEN_KEY, token)
  } catch {
    // التخزين ممكن يكون محجوب (مثلًا private mode)، نتجاهل الخطأ
  }
}

export function clearToken() {
  try {
    sessionStorage.removeItem(TOKEN_KEY)
  } catch {
    // ن: نتجاهل الخطأ لو التخزين محجوب
  }
}