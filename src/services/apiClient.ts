import { API_BASE_URL } from '../config/api'
import type { ApiEnvelope } from '../types/api'
import { clearToken, getToken } from './tokenStorage'

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

type RequestOptions = {
  method?: 'GET' | 'POST'
  body?: unknown
  query?: Record<string, string | number | undefined>
  auth?: boolean
}

function buildUrl(path: string, query?: RequestOptions['query']): string {
  const url = new URL(API_BASE_URL + path)
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== '') {
        url.searchParams.set(key, String(value))
      }
    }
  }
  return url.toString()
}

function defaultMessage(status: number, auth: boolean): string {
  if (status === 401) {
    return auth ? 'انتهت الجلسة، سجّل الدخول مرة أخرى.' : 'اسم المستخدم أو كلمة المرور غير صحيحة.'
  }
  if (status === 403) return 'هذا الحساب غير مصرح له بالدخول.'
  if (status === 404) return 'غير موجود.'
  if (status === 409) return 'لا يمكن تنفيذ هذا الإجراء على البلاغ.'
  if (status >= 500) return 'حدث خطأ في السيرفر، حاول مرة أخرى.'
  return 'حدث خطأ، حاول مرة أخرى.'
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, query, auth = true } = options

  const headers: Record<string, string> = { 'Accept-Language': 'ar-EG' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let response: Response
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError(0, 'تعذر الاتصال بالسيرفر. تأكد من الإنترنت وحاول مرة أخرى.')
  }


  const text = await response.text()
  let json: Partial<ApiEnvelope<T>> | null = null
  if (text) {
    try {
      json = JSON.parse(text) as Partial<ApiEnvelope<T>>
    } catch {
      json = null
    }
  }

  if (response.status === 401 && auth) {
    clearToken()
    window.location.assign('/login')
  }

  if (!response.ok) {
    throw new ApiError(response.status, json?.message || defaultMessage(response.status, auth))
  }

  return json?.data as T
}