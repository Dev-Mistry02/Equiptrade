import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        configure(proxy) {
          proxy.on('proxyReq', proxyRequest => {
            proxyRequest.removeHeader('origin')
          })
        },
      },
      '/socket.io': {
        target: 'http://localhost:4000',
        ws: true,
      },
    }
  }
})
