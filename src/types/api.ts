export interface ApiEnvelope<T> {
  message: string | null
  data: T
  description: string | null
  errors: unknown
  statusCode: number
}

export interface PagedResult<T> {
  items: T[]
  totalCount: number
  page: number
  pageSize: number
  totalPages: number
}