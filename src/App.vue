<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ThLarge, Times } from '@vicons/fa'
import SiteLinks from './components/SiteLinks.vue'
import Profile from './components/Profile.vue'
import Clock from './components/Clock.vue'
import Quote from './components/Quote.vue'
import Capsule from './components/Capsule.vue'
import Wallpaper from './components/Wallpaper.vue'
import { site } from './config.js'
import { greeting } from './time.js'

const viewport = matchMedia('(max-width: 720px)')
const mobile = ref(viewport.matches)
const menu = ref(false)
const loading = ref(true)
const cursor = ref(null)
const showQuote = ref(false)
const box = ref(false)
const preview = ref(false)
const message = ref('')
const now = ref(new Date())
const year = computed(() => now.value.getFullYear())
const startYear = Number(site.start.slice(0, 4))
const memorial = computed(() => ({
  '4.4': '清明节', '5.12': '汶川大地震纪念日', '7.7': '中国人民抗日战争纪念日',
  '9.18': '九·一八事变纪念日', '12.13': '南京大屠杀死难者国家公祭日',
})[`${now.value.getMonth() + 1}.${now.value.getDate()}`])

let timer, noticeTimer
function notify(text, duration = 2300) {
  message.value = text
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => { message.value = '' }, duration)
}

function resize() {
  mobile.value = viewport.matches
  menu.value = showQuote.value = box.value = false
}

function togglePreview(event) {
  if (event.button !== 1 || event.target.closest('a,button')) return
  event.preventDefault()
  preview.value = !preview.value
  notify(preview.value ? '已开启壁纸展示状态' : '已退出壁纸展示状态')
}

function moveCursor(event) {
  if (cursor.value) cursor.value.style.translate = `${event.clientX}px ${event.clientY}px`
}

function onKey(event) {
  if (event.key !== 'Escape') return
  if (preview.value) preview.value = false
  else if (box.value) box.value = false
  else menu.value = false
}

onMounted(() => {
  timer = setInterval(() => { now.value = new Date() }, 1000)
  viewport.addEventListener('change', resize)
  window.addEventListener('mousedown', togglePreview)
  window.addEventListener('keydown', onKey)
  if (memorial.value) notify('今天是' + memorial.value, 14000)
  else notify(greeting(now.value.getHours()) + '  欢迎来到我的主页', 3000)
})
onUnmounted(() => {
  clearInterval(timer)
  clearTimeout(noticeTimer)
  viewport.removeEventListener('change', resize)
  window.removeEventListener('mousedown', togglePreview)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div
    class="page" :class="{ memorial }" @mousemove="moveCursor"
    @contextmenu.prevent="notify('为了浏览体验，本站禁用右键')"
  >
    <Wallpaper :mobile="mobile" :preview="preview" />
    <div v-if="loading" class="loader" aria-hidden="true" @animationend.self="loading = false">
      <i></i>{{ site.author }}<small>加载中</small>
    </div>
    <div v-show="!preview" class="foreground">
      <main>
        <Profile v-show="!menu" :mobile="mobile" :open="box" @toggle="box = !box" />
        <section v-show="!box && (!mobile || menu)" class="dashboard" aria-label="网站和时间">
          <button v-if="mobile" class="mobile-title" aria-label="切换一言和时间" @click="showQuote = !showQuote">
            {{ site.name }}{{ site.suffix }}
          </button>
          <div class="widgets" :class="{ 'show-quote': showQuote }">
            <Quote @notice="notify" />
            <Clock :now="now" />
          </div>
          <SiteLinks />
        </section>
        <Capsule v-if="box" :now="now" @close="box = false" />
      </main>
      <button v-if="mobile" class="menu" :aria-label="menu ? '返回首页' : '打开网站列表'" @click="menu = !menu">
        <Times v-if="menu" /><ThLarge v-else />
      </button>
      <footer>
        <span class="copyright">Copyright  </span>©
        <span v-if="year > startYear">{{ startYear }} - </span>{{ year }}
        <a href="/">{{ site.author }}</a>
        &amp; {{ site.filing }}
        <a class="moe-icp" href="https://icp.gov.moe/20278886.html" target="_blank" rel="noopener noreferrer">萌ICP备20278886号</a>
      </footer>
    </div>
    <div v-if="!mobile" ref="cursor" class="cursor" aria-hidden="true"></div>
    <Transition><div v-if="message" class="notice" role="status">{{ message }}</div></Transition>
  </div>
</template>
