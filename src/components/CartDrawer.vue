<script setup lang="ts">
import { useUiStore } from '../stores/ui'
import { useCartStore } from '../stores/cart'

const $ui = useUiStore()
const $cart = useCartStore()
</script>

<template>
  <div v-if="$ui.cartOpen" class="fixed inset-0 z-50">
    <div class="absolute inset-0 bg-black/50" @click="$ui.cartOpen = false"></div>
    <div class="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl p-6 overflow-y-auto">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-bold">Your Cart</h2>
        <button class="text-sm" @click="$ui.cartOpen = false">Close</button>
      </div>

      <div v-if="!$cart.count" class="text-slate-600">Your cart is empty.</div>
      <div v-else class="space-y-3">
        <div v-for="line in $cart.lines" :key="line.product_id" class="flex items-center gap-3 border rounded-xl p-3">
          <div class="flex-1">
            <div class="font-medium">{{ line.name }}</div>
            <div class="text-xs text-slate-600">Price: ${{ Number(line.price).toFixed(2) }}</div>
          </div>
          <div class="flex items-center gap-2">
            <button class="w-8 h-8 rounded bg-slate-100" @click="$cart.setQty(line.product_id, Math.max(1, line.quantity - 1))">-</button>
            <div class="w-8 text-center">{{ line.quantity }}</div>
            <button class="w-8 h-8 rounded bg-slate-100" @click="$cart.setQty(line.product_id, line.quantity + 1)">+</button>
          </div>
          <div class="font-bold">${{ (line.price * line.quantity).toFixed(2) }}</div>
          <button class="text-sm text-red-600" @click="$cart.remove(line.product_id)">Remove</button>
        </div>

        <div class="flex items-center justify-between text-sm font-bold">
          <span>Subtotal</span>
          <span>${{ $cart.subtotal.toFixed(2) }}</span>
        </div>
        <button class="btn-primary w-full" @click="$ui.cartOpen = false">Checkout</button>
      </div>
    </div>
  </div>
</template>
