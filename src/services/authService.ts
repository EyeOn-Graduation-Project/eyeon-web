import type { LoginCredentials } from '../types/auth'
import { ApiError, apiRequest } from './apiClient'
import { clearToken, isAuthenticated as hasToken, setToken } from './tokenStorage'

export class AuthError extends Error {}

interface LoginResponse {
  accessToken: string
  refreshToken: string
  tokenExpiration: string
  fullName: string
  userName: string
}

export async function login(credentials: LoginCredentials): Promise<void> {
  try {
    const data = await apiRequest<LoginResponse>('/api/Auth/operator_login', {
      method: 'POST',
      body: {
        userName: credentials.username,
        password: credentials.password,
      },
      auth: false,
    })

    // we keep only the access token; the refresh token is not stored
    setToken(data.accessToken)
  } catch (error) {
    if (error instanceof ApiError) {
      throw new AuthError(error.message)
    }
    throw error
  }
}

export function logout(): void {
  clearToken()
}

export function isAuthenticated(): boolean {
  return hasToken()
}