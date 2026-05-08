import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'

export default defineConfig({
  plugins: [preact()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'template-minimal': ['./src/templates/minimal/Minimal.jsx'],
          'template-fresh':   ['./src/templates/fresh/Fresh.jsx'],
          'template-dark':    ['./src/templates/dark/Dark.jsx'],
          'template-premium': ['./src/templates/premium/Premium.jsx'],
        }
      }
    }
  }
})
