import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const cartOpen = ref(false)
  const searchOpen = ref(false)
  const unreadNotifications = ref(0)

  const toasts = ref<any[]>([])
  function toast(message: string, kind: 'success' | 'error' = 'success') {
    const id = Date.now() + Math.random()
    toasts.value.push({ id, message, kind })
    setTimeout(() => {
      toasts.value = toasts.value.filter((t) => t.id !== id)
    }, 2500)
  }

  return { cartOpen, searchOpen, unreadNotifications, toasts, toast }
})
