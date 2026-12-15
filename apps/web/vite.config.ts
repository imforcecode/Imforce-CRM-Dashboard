import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      // Plain-TS data shared with the mobile app (packages/shared).
      '@shared': path.resolve(import.meta.dirname, '../../packages/shared/src'),
    },
  },
  // Tauri's devUrl points at port 3000, so pin the dev server there.
  server: {
    port: 3000,
    strictPort: true,
    // Let the dev server read packages/shared, which sits outside apps/web.
    fs: {
      allow: [path.resolve(import.meta.dirname, '../..')],
    },
  },
  clearScreen: false,
})
