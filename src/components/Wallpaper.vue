<script setup>
import { computed, ref, watch } from 'vue'
import { wallpaper } from '../config.js'

const props = defineProps({ mobile: Boolean, mode: String, selected: Number, preview: Boolean })
const emit = defineEmits(['notice'])
const today = new Date()
const day = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000
const randomIndex = 1 + Math.floor(Math.random() * wallpaper.localCount)
const local = computed(() => {
  let index = props.selected
  if (props.mode === '1') index = 1 + day % wallpaper.localCount
  if (props.mode === '2') index = randomIndex
  return `/images/background${index}.jpg`
})
const remote = computed(() => {
  if (props.mode !== '3') return ''
  return props.mobile ? wallpaper.mobile : wallpaper.desktop
})
const loaded = ref(false)
watch(remote, () => { loaded.value = false })
</script>

<template>
  <div class="wallpaper" :class="{ preview }">
    <img :src="local" alt="" fetchpriority="high" />
    <img
      v-if="remote" :key="remote" :src="remote" alt="" :class="{ ready: loaded }"
      referrerpolicy="no-referrer" @load="loaded = true"
      @error="emit('notice', '壁纸加载失败，已临时切换回默认')"
    />
    <a v-if="preview" :href="loaded ? remote : local" target="_blank" rel="noopener noreferrer" download>
      下载壁纸
    </a>
  </div>
</template>

<style scoped>
.wallpaper, .wallpaper::after, img { position: fixed; inset: 0; width: 100%; height: 100%; }
.wallpaper { overflow: hidden; }
img { object-fit: cover; animation: reveal 1.2s ease-out; }
img + img { opacity: 0; transition: opacity .65s; }
img.ready { opacity: 1; }
.wallpaper::after {
  content: '';
  background: radial-gradient(transparent, #00000080), radial-gradient(transparent 33%, #0000004d 166%);
  transition: opacity 1s;
}
.preview::after { opacity: 0; pointer-events: none; }
a {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  padding: 10px 26px;
  border-radius: 8px;
  background: #0005;
}
@keyframes reveal {
  from { filter: blur(20px) brightness(.3); transform: scale(1.6); }
}
</style>
