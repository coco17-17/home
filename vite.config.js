import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'
import { site, wallpaper } from './src/config.js'
import links from './public/links.json' with { type: 'json' }

export default defineConfig({
  define: { __DEFAULT_LINKS__: JSON.stringify(links) },
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: site.author,
        short_name: site.author,
        description: '一个默默无闻的主页',
        lang: 'zh-CN',
        start_url: '/',
        display: 'standalone',
        background_color: '#424242',
        theme_color: '#424242',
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
