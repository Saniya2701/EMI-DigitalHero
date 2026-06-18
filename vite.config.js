import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    port: 3000,
    strictPort: false,
    open: true
  },

  build: {
    target: 'esnext',

    // ✅ FIX: use esbuild instead of terser
    minify: 'esbuild',

    sourcemap: false,

    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom']
        }
      }
    }
  }
})