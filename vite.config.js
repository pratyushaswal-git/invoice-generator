import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'
import path from 'path'

export default defineConfig({
  plugins: [preact()],
  resolve: {
    alias: {
      'wouter/preact': path.resolve('./node_modules/wouter/preact/index.js'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'firebase': ['firebase/app', 'firebase/auth', 'firebase/firestore'],
          'template-minimal': ['./src/templates/minimal/Minimal.jsx'],
          'template-fresh':   ['./src/templates/fresh/Fresh.jsx'],
          'template-dark':    ['./src/templates/dark/Dark.jsx'],
          'template-premium': ['./src/templates/premium/Premium.jsx'],
        }
      }
    }
  }
})
