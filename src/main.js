import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

createApp(App).mount('#app')

const font = document.createElement('link')
font.rel = 'stylesheet'
font.href = 'https://s1.hdslb.com/bfs/static/jinkela/long/font/regular.css'
document.head.append(font)
