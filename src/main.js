import { createApp } from 'vue'
import App from './App.vue'
import { site } from './config.js'
import './style.css'

createApp(App).mount('#app')

if (site.fontCss) {
  const font = document.createElement('link')
  font.rel = 'stylesheet'
  font.href = site.fontCss
  document.head.append(font)
}
