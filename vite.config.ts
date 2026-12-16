import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** URL base del sitio (debe terminar en /). Usado en index.html para OG y canonical. */
const SITE_URL = new URL(process.env.VITE_SITE_URL?.trim() || 'https://xkqax.github.io/Portafolio/')
SITE_URL.pathname = SITE_URL.pathname.replace(/\/?$/, '/')
SITE_URL.search = ''
SITE_URL.hash = ''

/** Inyecta la URL del sitio en index.html (crawlers sin JS ven og:image y og:url absolutos). */
function htmlSeoPlugin() {
  return {
    name: 'html-seo-url',
    transformIndexHtml(html: string) {
      return html.replaceAll('__SITE_URL__', () => SITE_URL.href)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [htmlSeoPlugin(), react(), tailwindcss()],
  base: '/Portafolio/',
  build: {
    assetsInlineLimit: (filePath) => /[\\/]assets[\\/]projects[\\/]/.test(filePath) ? false : undefined,
  },
})
