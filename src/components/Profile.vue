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
      <span class="brand">{{ site.name }}<small>{{ site.suffix }}</small></span>
    </h1>
    <button
      class="glass description" :disabled="mobile" :aria-expanded="open"
      aria-controls="capsule" @click="$emit('toggle')"
    >
      <QuoteLeft />
      <span class="copy" :key="open">
        <span>{{ open ? site.capsuleHello : site.hello }}</span>
        {{ open ? site.capsuleText : site.description }}
      </span>
      <QuoteRight />
    </button>
    <nav v-if="social.length" class="social" aria-label="社交链接">
      <div>
        <a
          v-for="item in social" :key="item.name" :href="item.href" :aria-label="item.name"
          target="_blank" rel="noopener noreferrer" @mouseenter="tip = item.tip || item.name"
          @mouseleave="tip = ''" @focus="tip = item.tip || item.name" @blur="tip = ''"
        >
          <img :src="`/images/icon/${item.icon}.png`" alt="" width="24" height="24" />
        </a>
      </div>
      <span>{{ tip || site.contact }}</span>
    </nav>
  </section>
</template>

<style scoped>
.profile { transform: translateY(20px); min-width: 0; }
h1, .description, .social { width: min(460px, 100%); }
h1 { text-align: center; container-type: inline-size; }
.brand { font-size: min(6rem, 22cqw); text-shadow: 0 2px 12px #0004; }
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
  .brand { font-size: min(5rem, 22cqw); }
}
@media (max-width: 380px) {
  .copy { margin-inline: 8px; font-size: .9rem; }
}
</style>
