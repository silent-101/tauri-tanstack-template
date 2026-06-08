import { defineConfig } from 'vite'

import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const host = process.env.TAURI_DEV_HOST

export default defineConfig({
  // Needed for Tauri + debugging Rust logs
  clearScreen: false,

  resolve: {
    tsconfigPaths: true,
  },

  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart(),
    react(),
  ],

  server: {
    port: 5173,
    strictPort: true,

    host: host || false,

    hmr: host
      ? {
        protocol: 'ws',
        host,
        port: 1421,
      }
      : undefined,

    watch: {
      ignored: ['**/src-tauri/**'],
    },
  },

  envPrefix: ['VITE_', 'TAURI_ENV_*'],

  build: {
    target:
      process.env.TAURI_ENV_PLATFORM === 'windows'
        ? 'chrome105'
        : 'safari13',

    minify: !process.env.TAURI_ENV_DEBUG ? 'esbuild' : false,

    sourcemap: !!process.env.TAURI_ENV_DEBUG,
  },
})
