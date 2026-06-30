<script setup lang="ts">
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import CartDrawer from '../components/CartDrawer.vue'
</script>

<template>
  <div class="min-h-screen text-foreground bg-[var(--color-background)]">
    <Header />

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <router-view />
    </main>
    <Footer />
    <CartDrawer />
  </div>
</template>
