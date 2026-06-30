import { api } from './api'
import type { Notification } from '../types.d'

function unwrap(data: unknown) {
  if (data && typeof data === 'object' && 'data' in (data as Record<string, unknown>)) {
    const next = (data as { data?: unknown }).data
    if (next !== undefined) return next
  }
  return data
}

export async function fetchNotifications(): Promise<Notification[]> {
  const res = await api.get('/user/notifications')
  const next = unwrap(res.data)
  if (Array.isArray(next)) return next as Notification[]
  return []
}

export async function markNotificationRead(id: number): Promise<void> {
  await api.post(`/user/notifications/${id}/read`)
}

export async function unreadNotificationCount(): Promise<{ count: number }> {
  const res = await api.get('/user/notifications/unread-count')
  const next = unwrap(res.data)
  if (next && typeof next === 'object' && 'count' in (next as Record<string, unknown>)) {
    return { count: Number((next as Record<string, unknown>).count ?? 0) }
  }
  return { count: 0 }
}
