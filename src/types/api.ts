export interface ApiEnvelope<T> {
  message: string | null
  data: T
  description: string | null
  errors: unknown
  statusCode: number
}