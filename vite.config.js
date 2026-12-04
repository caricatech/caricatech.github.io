import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from the root of https://caricatech.github.io/
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  base: '/',
  plugins: [react()],
})
