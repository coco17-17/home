<script setup>
import { onMounted, ref } from 'vue'
import { getQuote } from '../api.js'

const emit = defineEmits(['notice'])
const quote = ref({ text: '我的终点，与幸福同在。', from: 'AIR' })
const refreshing = ref(false)

async function refresh() {
  if (refreshing.value) return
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
  <button class="glass quote" title="点击换一句" :aria-busy="refreshing" @click="refresh">
    <span :key="quote.text">{{ quote.text }}</span>
    <strong>-「 {{ quote.from }} 」</strong>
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
