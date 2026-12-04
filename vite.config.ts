import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base: './' — сборку можно выложить в любую папку или на любой поддомен
export default defineConfig({
  base: './',
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      scss: { additionalData: `@use "@/styles/mixins" as *;\n` },
    },
  },
  resolve: {
    alias: { '@': new URL('./src', import.meta.url).pathname },
  },
})
