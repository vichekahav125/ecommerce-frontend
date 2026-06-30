import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSearchStore = defineStore('search', () => {
  const keyword = ref('')
  const categoryId = ref<number | null>(null)

  function set(q: string, category?: number | null) {
    keyword.value = q
    if (typeof category === 'number') categoryId.value = category
  }

  function clear() {
    keyword.value = ''
    categoryId.value = null
  }

  return { keyword, categoryId, set, clear }
})
