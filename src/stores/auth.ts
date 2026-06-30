type User = {
  id: number
  name: string
  email: string
}

const TOKEN = 'user_token'


import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(typeof window !== 'undefined' ? localStorage.getItem(TOKEN) : null)
  const user = ref<User | null>(typeof window !== 'undefined' ? safeParse() : null)

  function safeParse(): User | null {

    try {
      const raw = localStorage.getItem('user')
      return raw ? (JSON.parse(raw) as User) : null
    } catch {
      return null
    }
  }

  function set(t: string, u: User) {
    token.value = t
    user.value = u
    localStorage.setItem(TOKEN, t)
    localStorage.setItem('user', JSON.stringify(u))
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem(TOKEN)
    localStorage.removeItem('user')
  }

  return { token, user, set, logout }
})
