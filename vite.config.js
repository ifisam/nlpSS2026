import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // For GitHub Pages, set VITE_BASE to '/<REPO_NAME>/' before building.
  // Example: VITE_BASE='/nlp-portal/' npm run build
  base: process.env.VITE_BASE || '/nlpSS2026/',
  plugins: [react()],
  build: {
    target: 'es2019'
  }
})
