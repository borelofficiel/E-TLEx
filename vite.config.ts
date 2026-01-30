import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    // Les plugins React et Tailwind sont nécessaires pour ton projet
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ pour accéder à src depuis n'importe quel fichier
      '@': path.resolve(__dirname, './src'),
    },
  },
  // 👉 Ajouté pour GitHub Pages : le nom du repository
  // Cela permet à Vite de générer les chemins corrects pour les assets
  base: '/E-TLEx/'
})
