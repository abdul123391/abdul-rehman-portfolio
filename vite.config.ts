import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { frameManifestPlugin } from './vite-plugins/frameManifestPlugin.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    frameManifestPlugin('public/frames'),
    react(),
  ],
  build: {
    target: 'es2020',
  },
})
