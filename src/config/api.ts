const baseUrl = import.meta.env.VITE_API_BASE_URL

if (!baseUrl) {
  throw new Error('VITE_API_BASE_URL is missing. Copy .env.example to .env and set it.')
}

export const API_BASE_URL = baseUrl.replace(/\/$/, '')