import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: [
        { find: '@', replacement: path.resolve(import.meta.dirname, './src') },
        {'find': /^react-remove-scroll$/, 'replacement': path.resolve(import.meta.dirname, './src/lib/removeScroll.jsx')}
      ]
    },
    server: {
      // Invoice Processing uses 5173 / 4000, so both apps can run side by side
      port: 5174,
      proxy: {
        // Forward API calls to the Express backend, which serves them without the /api prefix
        '/api': {
          target: env.VITE_API_PROXY_TARGET || 'http://localhost:3000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  }
})
