import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'
import { navigation, site, wallpaper } from './home.config.js'
import './scripts/check-config.js'

const links = JSON.stringify(navigation.links, null, 2) + '\n'

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'home-config',
      transformIndexHtml(html) {
        return html.replace(/\{\{(\w+)\}\}/g, (_, key) => escapeHtml(site[key]))
      },
      configureServer(server) {
        server.middlewares.use('/links.json', (req, res) => {
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(links)
        })
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'links.json', source: links })
      },
    },
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: site.title,
        short_name: site.title,
        description: site.metaDescription,
        lang: 'zh-CN',
        start_url: '/',
        display: 'standalone',
        background_color: site.themeColor,
        theme_color: site.themeColor,
        icons: [192, 512].map(size => ({
          src: `/brand/${size}.png`,
          sizes: `${size}x${size}`,
          type: 'image/png',
        })),
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,png,ico,ttf}', wallpaper.fallback.slice(1)],
      },
    }),
  ],
})
