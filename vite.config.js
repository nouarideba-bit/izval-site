import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { htmlStatique, donneesStructurees, STYLE } from './prerendu.js'

// Injecte dans index.html le texte complet du site et les données structurées (schema.org),
// pour Google et les moteurs d'IA qui n'exécutent pas le JavaScript.
const prerendu = () => ({
  name: 'izval-prerendu',
  transformIndexHtml: (html) =>
    html
      .replace('<!--prerendu-->', htmlStatique())
      .replace('</head>', `    ${donneesStructurees()}\n    ${STYLE}\n  </head>`),
})

// base './' : le build fonctionne depuis n'importe quel dossier (izval chez OVH, GitHub Pages).
export default defineConfig({
  plugins: [react(), prerendu()],
  base: './',
  build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
})
