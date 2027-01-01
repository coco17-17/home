import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'TTSGFCの主页',
        short_name: 'TTSGFCの主页',
        description: '一个默默无闻的主页',
        lang: 'zh-CN',
        start_url: '/',
        display: 'standalone',
        background_color: '#424242',
        theme_color: '#424242',
        icons: [48, 72, 96, 128, 144, 192, 512].map(size => ({
          src: `/images/icon/${size}.${size < 96 ? 'png' : 'jpg'}`,
          sizes: `${size}x${size}`,
          type: size < 96 ? 'image/png' : 'image/jpeg',
        })),
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,jpg,png,ico,ttf}'],
      },
    }),
  ],
})
