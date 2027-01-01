<script setup>
import { Clock, Cog, TimesCircle } from '@vicons/fa'
import { site } from '../config.js'
import { progress, siteAge } from '../time.js'

defineProps({ now: Date, showAge: Boolean })
defineEmits(['close', 'settings'])
</script>

<template>
  <section id="capsule" class="glass capsule">
    <div class="actions">
      <button aria-label="全局设置" @click="$emit('settings')"><Cog /></button>
      <button aria-label="关闭时光胶囊" @click="$emit('close')"><TimesCircle /></button>
    </div>
    <h2><Clock />时光胶囊</h2>
    <div v-for="item in progress(now)" :key="item.name" class="period">
      <div class="label">
        <span>{{ item.name }}已度过 <b>{{ item.passed }}</b> {{ item.unit }}</span>
        <i>剩余 {{ item.remaining }} {{ item.unit }}</i>
      </div>
      <div class="track">
        <div :style="{ width: item.percent + '%' }"></div>
        <span :style="{ left: `max(54px, ${item.percent}%)` }">{{ item.percent }}%</span>
      </div>
    </div>
    <p v-if="showAge" class="age">本站已经苟活了 {{ siteAge(site.start, now) }}</p>
    <p class="extra">{{ site.extra }}</p>
  </section>
</template>

<style scoped>
.capsule {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 80%;
  padding: 30px;
  animation: fade .35s;
}
.capsule:hover, .capsule:active { transform: none; }
.actions { position: absolute; top: 14px; right: 14px; display: flex; gap: 14px; }
.actions button { font-size: 26px; opacity: .55; transition: .2s; }
.actions button:hover { opacity: 1; transform: scale(1.15); }
h2 { display: flex; gap: 6px; align-items: center; font-size: 1.1rem; font-weight: normal; margin: 3px 0 24px; }
h2 svg { font-size: 24px; }
.period { margin-bottom: 1rem; }
.label { display: flex; justify-content: space-between; margin-bottom: 8px; }
.label i, .age { opacity: .7; font-size: .85rem; }
.track { height: 20px; border-radius: 20px; background: #fff3; position: relative; }
.track div { height: 100%; background: #ffffff50; border-radius: inherit; }
.track span { position: absolute; top: 0; padding-right: 6px; font-size: 12px; line-height: 20px; transform: translateX(-100%); }
.age { text-align: center; }
.extra { flex: 1; display: grid; place-items: center; margin-top: 20px; }
</style>
