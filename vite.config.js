import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'https://app.nexchatz.workers.dev',
        changeOrigin: true,
        configure(proxy) {
          proxy.on('proxyReq', (proxyReq) => proxyReq.setHeader('Origin', 'https://app.nexchatz.workers.dev'))
        },
      },
    },
  },
  build: { sourcemap: true },
})
