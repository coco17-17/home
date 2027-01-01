<script setup>
import { computed, ref, watch } from 'vue'
import { wallpaper } from '../config.js'

const props = defineProps({ mobile: Boolean, preview: Boolean })
const remote = computed(() => props.mobile ? wallpaper.mobile : wallpaper.desktop)
const status = ref('loading')

watch(remote, (_, __, onCleanup) => {
  status.value = 'loading'
  const timer = setTimeout(() => {
    if (status.value === 'loading') status.value = 'failed'
  }, wallpaper.timeoutMs)
  onCleanup(() => clearTimeout(timer))
}, { immediate: true })
</script>

<template>
  <div class="wallpaper" :class="{ preview }">
    <img :src="wallpaper.fallback" alt="" fetchpriority="high" />
    <img
      v-if="remote && status !== 'failed'" :key="remote" :src="remote" alt="" :class="{ ready: status === 'ready' }"
      referrerpolicy="no-referrer" @load="status = 'ready'" @error="status = 'failed'"
    />
    <a v-if="preview" :href="status === 'ready' ? remote : wallpaper.fallback" target="_blank" rel="noopener noreferrer" download>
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
