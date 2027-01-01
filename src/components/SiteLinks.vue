<script setup>
import { computed, onMounted, ref } from 'vue'
import { Code, Fire, FolderOpen, Link, Server } from '@vicons/fa'

const icons = new Map([['code', Code], ['server', Server], ['folder', FolderOpen], ['fire', Fire]])
const links = ref(__DEFAULT_LINKS__)
const page = ref(1)
const pageSize = 6
const pages = computed(() => Math.ceil(links.value.length / pageSize))
const items = computed(() => links.value.slice((page.value - 1) * pageSize, page.value * pageSize))

onMounted(async () => {
  // 先显示构建时的同一份配置, 断网或远程配置无效时继续使用它.
  try {
    const response = await fetch('/links.json', { cache: 'no-cache', signal: AbortSignal.timeout(5000) })
    if (!response.ok) return
    const data = await response.json()
    if (!Array.isArray(data)) return
    const valid = data.filter(item => typeof item?.name === 'string' && item.name.trim()
      && /^https?:\/\//i.test(item.href) && URL.canParse(item.href))
    if (data.length && !valid.length) return
    links.value = valid
    page.value = Math.min(page.value, pages.value || 1)
  } catch {
    // 离线时无需阻止访问已保存的入口.
  }
})
</script>

<template>
  <template v-if="items.length">
    <h2><Link />网站列表</h2>
    <nav class="sites" aria-label="网站列表" :class="{ compact: items.length > 4 || items.length === 3 }">
      <a
        v-for="item in items" :key="item.href" class="glass" :href="item.href"
        target="_blank" rel="noopener noreferrer" :aria-label="item.name"
      >
        <component :is="icons.get(item.icon) || Link" /><span>{{ item.name }}</span>
      </a>
    </nav>
    <div v-if="pages > 1" class="pagination">
      <button
        v-for="n in pages" :key="n" :aria-label="`第 ${n} 页`"
        :aria-current="page === n ? 'page' : undefined" @click="page = n"
      ></button>
    </div>
    <div v-else class="indicator"></div>
  </template>
</template>
