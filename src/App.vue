<script setup lang="ts">
import { useUiStore } from './stores/ui'
import { useCartStore } from './stores/cart'
import { useAuthStore } from './stores/auth'

const $ui = useUiStore()
const $cart = useCartStore()
const $auth = useAuthStore()
</script>

<template>
  <router-view />
</template>

