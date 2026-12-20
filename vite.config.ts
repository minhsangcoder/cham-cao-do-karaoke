import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' để chạy được ở GitHub Pages (thư mục con) và mở thẳng file.
export default defineConfig({
  base: './',
  plugins: [react()],
})
