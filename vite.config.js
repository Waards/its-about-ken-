import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Served from GitHub Pages at https://waards.github.io/its-about-ken-/
  base: '/its-about-ken-/',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
})
