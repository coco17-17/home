<script setup>
import { computed, onMounted, ref } from 'vue'
import { formatClock } from '../time.js'
import { getLocation, getWeather } from '../api.js'
import { services } from '../config.js'

const props = defineProps({ now: Date })
const clock = computed(() => formatClock(props.now))
const location = ref(null)
const weather = ref(null)
const loading = ref(true)
const details = ref(false)

async function refresh() {
  loading.value = true
  if (services.location.url) location.value = await getLocation().catch(() => null)
  const city = services.weather.cityParam && location.value?.city
  try {
    if (services.weather.url) weather.value = await getWeather(city)
  } catch {
    weather.value = city ? await getWeather().catch(() => null) : null
  } finally {
    loading.value = false
  }
}

onMounted(refresh)
</script>

<template>
  <section class="glass clock">
    <template v-if="!details">
      <div class="date">
        <time :datetime="clock.date">{{ clock.label }}<span class="wide"> {{ clock.weekday }}</span></time>
        <time class="digits" :datetime="clock.time">{{ clock.time }}</time>
      </div>
      <button v-if="services.weather.url || services.location.url" class="weather" :disabled="loading"
        :title="services.location.url ? '查看 IP 和地区' : '刷新天气'" @click="services.location.url ? details = true : refresh()">
        <template v-if="loading">{{ services.weather.url ? '正在获取天气...' : '正在获取地区...' }}</template>
        <template v-else-if="!services.weather.url">{{ location?.region || location?.city || '查看 IP 和地区' }}</template>
        <template v-else-if="weather">
          {{ weather.city }} {{ weather.summary }}<span class="wide"> {{ weather.wind }}</span>
        </template>
        <template v-else>天气数据获取失败</template>
      </button>
    </template>
    <div v-else class="details">
      <span>{{ location?.region || weather?.city || '地区未知' }}</span>
      <span>{{ location?.ip || 'IP 获取失败' }}</span>
      <div>
        <button @click="details = false; refresh()">重新获取</button>
        <button @click="details = false">返回</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.clock, .details {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  min-width: 0;
  height: 100%;
}
.clock { padding: 20px; }
.date { font-size: 1.1rem; white-space: nowrap; }
.digits {
  display: block;
  margin-top: 10px;
  font: 3.25rem UnidreamLED, monospace;
  letter-spacing: 2px;
}
.weather {
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.details { width: 100%; padding: 6px 0; }
.details span { user-select: text; overflow-wrap: anywhere; font-size: .9rem; }
.details button { margin: 0 8px; font-size: .9rem; }
.details button:hover { text-decoration: underline; }
@media (min-width: 911px) and (max-width: 1200px) {
  .wide { display: none; }
}
@media (min-width: 1201px) and (max-width: 1280px), (min-width: 911px) and (max-width: 992px) {
  .date { font-size: 1rem; }
}
@media (min-width: 911px) and (max-width: 992px) {
  .digits { font-size: 2.75rem; }
}
</style>
