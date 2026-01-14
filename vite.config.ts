import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // Định nghĩa alias "@"
    },
  },
  build: {
    rollupOptions: {
      external: [], // Để trống hoặc định nghĩa các thư viện ngoại trừ
    },
  },
})
