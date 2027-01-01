<script setup>
import { ref } from 'vue'
import { QuoteLeft, QuoteRight } from '@vicons/fa'
import { site, social } from '../config.js'

defineProps({ open: Boolean, mobile: Boolean })
defineEmits(['toggle'])
const tip = ref('')
</script>

<template>
  <section class="profile">
    <h1>
      <img src="/images/icon/logo.jpg" alt="" width="120" height="120" />
      <span class="brand">{{ site.name }}<small>{{ site.suffix }}</small></span>
    </h1>
    <button
      class="glass description" :disabled="mobile" :aria-expanded="open"
      aria-controls="capsule" @click="$emit('toggle')"
    >
      <QuoteLeft />
      <span class="copy" :key="open">
        <span>{{ open ? 'Oops !' : site.hello }}</span>
        {{ open ? '哎呀，这都被你发现了（ 再点击一次可关闭 ）' : site.description }}
      </span>
      <QuoteRight />
    </button>
    <nav class="social" aria-label="社交链接">
      <div>
        <a
          v-for="item in social" :key="item.name" :href="item.href" :aria-label="item.name"
          target="_blank" rel="noopener noreferrer" @mouseenter="tip = item.tip"
          @mouseleave="tip = ''" @focus="tip = item.tip" @blur="tip = ''"
        >
          <img :src="`/images/icon/${item.icon}.png`" alt="" width="24" height="24" />
        </a>
      </div>
      <span>{{ tip || '通过这里联系我吧' }}</span>
    </nav>
  </section>
</template>

<style scoped>
.profile { transform: translateY(20px); min-width: 0; }
h1, .description, .social { width: min(460px, 100%); }
h1 {
  display: flex;
  align-items: center;
  gap: min(22px, 4vw);
  font-weight: normal;
  container-type: inline-size;
}
h1 img { width: min(120px, 27cqw); height: auto; border-radius: 50%; }
.brand { transform: translateY(-8px); font-size: min(5rem, 16.5cqw); }
.description {
  display: flex;
  padding: 1rem;
  text-align: left;
  margin-top: 3.5rem;
}
.description svg { width: 16px; }
.description svg:last-child { align-self: flex-end; }
.copy { margin: .75rem 1rem; flex: 1; line-height: 2rem; animation: fade .3s; }
.copy span { font-family: Pacifico, cursive; display: block; }
.social {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 42px;
  margin-top: 1rem;
  border-radius: 6px;
  transition: background .3s;
}
.social div, .social a { display: flex; align-items: center; }
.social a { padding: 9px 12px; transition: transform .3s; }
.social a:hover { transform: scale(1.1); }
.social span { display: none; margin-right: 12px; animation: fade .4s; }
@media (min-width: 841px) {
  .social:is(:hover, :focus-within) { background: #0004; backdrop-filter: blur(5px); }
  .social:is(:hover, :focus-within) span { display: block; }
}
@media (max-width: 840px) {
  .social { width: 100%; justify-content: center; }
  .social div { width: 90%; justify-content: space-evenly; }
}
@media (max-width: 720px) {
  h1, .description { width: 100%; }
  h1 { gap: 4vw; min-height: 128px; }
  h1 img { max-width: 100px; }
  .brand { font-size: min(4.5rem, 16.5cqw); }
}
@media (min-width: 721px) and (max-width: 840px) {
  h1 { gap: 12px; }
}
@media (max-width: 380px) {
  .copy { margin-inline: 8px; font-size: .9rem; }
}
</style>
