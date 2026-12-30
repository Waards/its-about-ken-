import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the repo from /its-about-ken-/; Vercel serves it from the root.
// Vercel sets VERCEL=1 during its builds, so the same code works on both hosts.
const base = process.env.VERCEL ? '/' : '/its-about-ken-/'

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
})
