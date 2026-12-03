import type { LoginCredentials, LoginResult } from '../types/auth'
import { clearToken, getToken, saveToken } from './tokenStorage'

export class AuthError extends Error {}

export async function login(credentials: LoginCredentials): Promise<LoginResult> {
  await new Promise((resolve) => setTimeout(resolve, 800))

  if (credentials.username === 'admin' && credentials.password === '123456') {
    const result = { token: 'mock-token' }
    saveToken(result.token)
    return result
  }

  throw new AuthError('اسم المستخدم أو كلمة المرور غير صحيحة')
}

export function logout() {
  clearToken()
}

export function isAuthenticated() {
  return getToken() !== null
}