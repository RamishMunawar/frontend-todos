import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    open: false, // Prevent browser from auto-opening
    port: 5173
  },
  build: {
    // Ensure service worker is included in build
    rollupOptions: {
      output: {
        // Keep service worker at root
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]'
      }
    }
  },
  // Copy service worker to root during build
  publicDir: 'public'
})
