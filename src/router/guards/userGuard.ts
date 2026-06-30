import { useAuthStore } from '../../stores/auth'

export function userGuard(_: any, __: any, next: (v?: any) => any) {
  const auth = useAuthStore()
  if (auth.token) return next()
  return next({ name: 'login', query: { redirect: String(_.fullPath || '/') } })
}
