import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// A <username>.github.io repository is served from the root of the domain.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
