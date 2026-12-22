import { API_BASE_URL } from '../config/api'
import { clearToken, getToken } from './tokenStorage'

export async function fetchMediaBlob(url: string): Promise<Blob> {
  if (!url.startsWith(`${API_BASE_URL}/`)) {
    throw new Error('Untrusted media url')
  }

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${getToken() ?? ''}` },
  })

  if (response.status === 401) {
    clearToken()
    window.location.assign('/login')
  }
  if (!response.ok) {
    throw new Error(`Media request failed (${response.status})`)
  }

  return response.blob()
}