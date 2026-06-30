<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUiStore } from '../stores/ui'
import { searchProducts } from '../services/storefrontApi'

const $ui = useUiStore()
const router = useRouter()
const q = ref('')
const busy = ref(false)
const suggestions = ref<any[]>([])
const highlight = ref(-1)
let timer: any = 0

function hide() {
  $ui.searchOpen = false
}

function submit() {
  const text = (q.value || '').trim()
  if (!text) return
  router.push({ name: 'search', query: { q: text } })
  hide()
}

function pick(item?: any) {
  if (!item) return submit()
  router.push({ name: 'product-details', params: { id: String(item.id) } })
  hide()
}

function move(delta: number) {
  if (!suggestions.value.length) return
  highlight.value = (highlight.value + delta + suggestions.value.length) % suggestions.value.length
}

function currency(n: number) {
  return '$' + Number(n).toFixed(2)
}

watch(q, (val) => {
  clearTimeout(timer)
  highlight.value = -1
  const text = (val || '').trim()
  if (text.length < 2) {
    suggestions.value = []
    return
  }
  timer = setTimeout(async () => {
    busy.value = true
    try {
      const res = await searchProducts({ keyword: text, perPage: 6 })
      suggestions.value = ((res as any)?.data ?? (Array.isArray(res) ? res : [])) as any[]
    } catch {
      suggestions.value = []
    } finally {
      busy.value = false
    }
  }, 220)
})
</script>

<template>
  <div v-if="$ui.searchOpen" class="fixed inset-0 z-50 bg-black/60 flex items-start justify-center pt-24">
    <div class="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-4">
      <div class="flex items-center gap-3">
        <input v-model="q" class="flex-1 border rounded-xl px-4 py-3" placeholder="Search products..." autofocus @keyup.enter="submit" @keyup.down.prevent="move(1)" @keyup.up.prevent="move(-1)" @keyup.escape="hide" />
        <button class="btn-primary" @click="submit">Search</button>
        <button class="text-sm" @click="hide">Close</button>
      </div>

      <div v-if="busy" class="mt-2 text-sm text-slate-500">Searching…</div>
      <ul v-else-if="suggestions.length" class="mt-2 divide-y rounded-xl border">
        <li v-for="(it, idx) in suggestions" :key="it.id" class="flex items-center justify-between px-4 py-3 cursor-pointer" :class="idx === highlight ? 'bg-emerald-50' : 'hover:bg-slate-50'" @click="pick(it)" @mouseenter="highlight = idx">
          <div>
            <div class="font-medium">{{ it.name }}</div>
            <div class="text-xs text-slate-500">{{ it.category?.name ?? 'Uncategorized' }}</div>
          </div>
          <div class="text-sm font-semibold">{{ currency(Number(it.price)) }}</div>
        </li>
      </ul>
      <div v-else-if="q.trim().length >= 2" class="mt-2 rounded-xl border p-4 text-center text-slate-600">No suggestions</div>
    </div>
  </div>
</template>
