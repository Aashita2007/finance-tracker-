import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import os from 'node:os'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  // Store Vite dependency cache outside OneDrive to prevent Windows EPERM file-locking errors
  cacheDir: path.join(os.tmpdir(), 'vite-finance-tracker'),
})
