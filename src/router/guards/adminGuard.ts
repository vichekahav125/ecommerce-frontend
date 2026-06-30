import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'

export function adminGuard(to: RouteLocationNormalized, _from: RouteLocationNormalized, next: NavigationGuardNext) {
  const token = localStorage.getItem('admin_token')
  if (!token) {
    next({ path: '/admin/login' })
    return
  }
  next()
}

