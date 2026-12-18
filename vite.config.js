import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
// viteSingleFile bundles everything (photos included) into one index.html you can host anywhere.
export default defineConfig({ plugins: [react(), tailwindcss(), viteSingleFile()], build: { assetsInlineLimit: 100000000 } })
