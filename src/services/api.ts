import axios from 'axios'

export const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
})

api.interceptors.request.use((config: any) => {
  const url = config.url || ''

  if (typeof window === 'undefined') return config

  // Backend expects: Authorization: Bearer <token>
  // Frontend stores tokens as:
  // - user token: localStorage.user_token
  // - admin token: localStorage.admin_token

  // Robust prefix matching: support both relative and absolute URLs.
  const normalized = url.startsWith('http') ? new URL(url).pathname : url

  // User endpoints
  if (normalized === '/user/me' || normalized.startsWith('/user/')) {
    const token = localStorage.getItem('user_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
  }

  // Admin endpoints
  if (normalized.startsWith('/admin/')) {
    const token = localStorage.getItem('admin_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export default api

