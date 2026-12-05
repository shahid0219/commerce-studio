import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves a project site from https://<user>.github.io/commerce-studio/,
// so the Pages build needs that prefix. Local dev and `vite preview` stay at "/".
export default defineConfig(({ mode }) => ({
  base: mode === 'github-pages' ? '/commerce-studio/' : '/',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
}))
