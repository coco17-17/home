<script setup>
import { onMounted, ref } from 'vue'
import { getQuote } from '../api.js'
import { services } from '../config.js'

const emit = defineEmits(['notice'])
const quote = ref(services.quote.fallback)
const refreshing = ref(false)

async function refresh() {
  if (!services.quote.url || refreshing.value) return
  refreshing.value = true
  try {
    quote.value = await getQuote()
  } catch {
    emit('notice', '一言获取失败，已保留当前内容')
  } finally {
    refreshing.value = false
  }
}

onMounted(refresh)
</script>

<template>
  <button class="glass quote" :title="services.quote.url ? '点击换一句' : null" :disabled="!services.quote.url" :aria-busy="refreshing" @click="refresh">
    <span :key="quote.text">{{ quote.text }}</span>
    <strong v-if="quote.from">-「 {{ quote.from }} 」</strong>
  </button>
</template>

<style scoped>
.quote {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  padding: 20px;
  height: 165px;
  font-size: 1.1rem;
  text-align: left;
}
.quote span {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  animation: fade .3s;
}
.quote strong {
  align-self: flex-end;
  margin-top: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}
</style>
