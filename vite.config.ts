import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// Relative base path keeps assets working on GitHub Pages project URLs
// (https://<user>.github.io/<repo>/) without hardcoding the repo name.
// Combined with HashRouter, nested-route refreshes never 404.
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
})
