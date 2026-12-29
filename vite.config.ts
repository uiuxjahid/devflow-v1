import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps every link relative, so the site works at any address. The built site goes to docs/ for GitHub Pages.
export default defineConfig({ base: './', plugins: [react()], build: { outDir: 'docs' } })
