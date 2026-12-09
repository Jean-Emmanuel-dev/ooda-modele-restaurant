import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' rend les chemins relatifs : le site marche aussi bien
// à la racine d'un domaine que dans un sous-dossier (GitHub Pages).
export default defineConfig({
  base: './',
  plugins: [react()],
})
