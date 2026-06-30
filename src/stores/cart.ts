export interface CartLine {
  product_id: number
  name: string
  price: number
  quantity: number
  image?: string | null
}

import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    token: localStorage.getItem('user_token') || '',
    lines: [] as CartLine[],
    loading: false,
  }),
  getters: {
    count: (s) => s.lines.reduce((n, l) => n + l.quantity, 0),
    subtotal: (s) => s.lines.reduce((n, l) => n + Number(l.price) * l.quantity, 0)
  },
  actions: {
    set(token: string, lines: CartLine[]) {
      this.token = token
      this.lines = lines
    },
    upsert(line: CartLine) {
      this.token = localStorage.getItem('user_token') || this.token
      const idx = this.lines.findIndex(l => l.product_id === line.product_id)
      if (idx >= 0) {
        this.lines[idx] = { ...this.lines[idx], ...line }
      } else {
        this.lines.push(line)
      }
      this.save()
    },
    setQty(productId: number, qty: number) {
      const item = this.lines.find(l => l.product_id === productId)
      if (item) item.quantity = qty
      this.save()
    },
    remove(productId: number) {
      this.lines = this.lines.filter(l => l.product_id !== productId)
      this.save()
    },
    clear() {
      this.lines = []
      this.save()
    },
    save() {
      localStorage.setItem('cart', JSON.stringify(this.lines))
    },
    hydrate() {
      try {
        const raw = localStorage.getItem('cart')
        if (raw) this.lines = JSON.parse(raw)
      } catch {}
    }
  }
})
