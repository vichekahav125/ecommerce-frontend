import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/admin': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: {
      '@': 'C:/Users/VICHEKA.HAV/Desktop/FullStack-Ecommerce/ecommerce-frontend/src',
      '@components': 'C:/Users/VICHEKA.HAV/Desktop/FullStack-Ecommerce/ecommerce-frontend/src/components',
      '@utils': 'C:/Users/VICHEKA.HAV/Desktop/FullStack-Ecommerce/ecommerce-frontend/src/utils',
      '@stores': 'C:/Users/VICHEKA.HAV/Desktop/FullStack-Ecommerce/ecommerce-frontend/src/stores',
      '@services': 'C:/Users/VICHEKA.HAV/Desktop/FullStack-Ecommerce/ecommerce-frontend/src/services',
      '@assets': 'C:/Users/VICHEKA.HAV/Desktop/FullStack-Ecommerce/ecommerce-frontend/src/assets',
    },
  },
})
