import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    cssMinify: 'lightningcss',
    // No `manualChunks` here on purpose. Naming a chunk makes it part of the
    // entry's static graph, so Vite emits a `modulepreload` for it and the
    // browser fetches it on first paint — which silently defeats every lazy
    // boundary in the app (the WebGL runtime alone is ~270kB gzipped). Letting
    // the bundler split at the dynamic-import boundaries keeps those chunks
    // genuinely deferred.
    chunkSizeWarningLimit: 1200,
  },
})
