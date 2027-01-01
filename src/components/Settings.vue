<script setup>
import { ref } from 'vue'
import { CheckCircle, Cog, Github, PlusCircle, TimesCircle } from '@vicons/fa'
import { site, wallpaper } from '../config.js'

const props = defineProps({ prefs: Object })
const dialog = ref(null)
const modes = ['默认壁纸', '每日一图', '随机风景', '随机动漫']
const options = [
  ['siteStartShow', '建站日期显示'],
  ['footerBlur', '底栏背景模糊'],
]
const notes = [
  '桌面和手机分别加载横屏与竖屏壁纸', '接入 UAPI 天气与 IP 查询',
  '支持离线访问主页', '保留原站壁纸和字体',
  '网络异常时可使用本地壁纸', '适配窄屏和触屏设备',
]

function selectImage(index) {
  props.prefs.localIndex = index
  props.prefs.coverType = '0'
}

defineExpose({ open: () => dialog.value.showModal(), close: () => dialog.value.close() })
</script>

<template>
  <dialog ref="dialog" aria-label="全局设置" @click.self="dialog.close()">
    <div class="settings">
      <button class="close" aria-label="关闭设置" @click="dialog.close()"><TimesCircle /></button>
      <section class="about">
        <div class="brand">{{ site.name }}<small>{{ site.suffix }}</small></div>
        <div class="version">
          v 1.0.0
          <a href="https://github.com/coco17-17/home" target="_blank" rel="noopener" aria-label="源代码仓库"><Github /></a>
        </div>
        <div class="notes">
          <p>更新日志</p>
          <div v-for="(text, i) in notes" :key="text">
            <component :is="i < 3 ? PlusCircle : CheckCircle" />{{ text }}
          </div>
        </div>
      </section>
      <section class="options">
        <h2><Cog />全局设置</h2>
        <details name="settings" open>
          <summary>个性壁纸</summary>
          <div class="modes">
            <label v-for="(mode, i) in modes" :key="mode">
              <input v-model="prefs.coverType" type="radio" :value="String(i)" />{{ mode }}
            </label>
          </div>
          <div v-if="prefs.coverType === '0'" class="pictures">
            <button
              v-for="i in wallpaper.localCount" :key="i" :aria-label="'壁纸 ' + i"
              :aria-pressed="i === prefs.localIndex" @click="selectImage(i)"
            ><img :src="`/images/background${i}.jpg`" alt="" /></button>
          </div>
        </details>
        <details name="settings">
          <summary>个性化调整</summary>
          <label v-for="[key, name] in options" :key="key" class="row">
            {{ name }}<input v-model="prefs[key]" type="checkbox" role="switch" />
          </label>
        </details>
        <details name="settings">
          <summary>其他设置</summary>
          <p>点击一言换一句. 点击天气查看 IP 和地区. 鼠标中键切换壁纸展示, 按 Esc 返回.</p>
        </details>
      </section>
    </div>
  </dialog>
</template>

<style scoped>
dialog { width: 80%; height: 80%; border-radius: 6px; background: #ffffff66; }
.settings {
  min-height: 100%;
  position: relative;
  padding: 40px 4%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  animation: fade .3s;
}
.close { position: absolute; right: 14px; top: 14px; font-size: 28px; opacity: .65; }
.close:hover { opacity: 1; }
.brand { font-size: clamp(2.5rem, 6vw, 5rem); }
.version { display: flex; align-items: center; gap: 12px; font: 2rem Pacifico, cursive; margin: 10px 0 30px; }
.version a { font-size: 24px; }
.notes, details { background: #0003; border-radius: 8px; }
.notes { padding-bottom: 8px; }
.notes p { padding: 16px 20px; border-bottom: 1px solid #fff4; margin-bottom: 12px; }
.notes div, h2 { display: flex; align-items: center; gap: 8px; font-weight: normal; margin-bottom: 16px; }
.notes div { padding: 0 20px; }
.notes svg { font-size: 20px; }
h2 { font-size: 18px; }
h2 svg { font-size: 28px; }
details { margin-bottom: 12px; padding: 0 16px; }
details[open] { padding-bottom: 16px; }
summary { line-height: 48px; }
.modes, .pictures { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.modes label, .row {
  display: flex;
  gap: 6px;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  min-height: 40px;
}
.modes label { cursor: pointer; background: #fff2; border-radius: 8px; }
.modes label:has(:checked), .pictures [aria-pressed=true] { outline: 2px solid white; }
input { accent-color: #eee; margin: 0; }
.pictures { margin-top: 16px; grid-template-columns: repeat(5, 1fr); }
.pictures img { width: 100%; aspect-ratio: 1.6; object-fit: cover; display: block; }
.row { justify-content: space-between; }
[role=switch] {
  appearance: none;
  background: #0004;
  width: 40px;
  height: 20px;
  border-radius: 10px;
  padding: 2px;
}
[role=switch]::before { content: ''; display: block; width: 16px; height: 16px; border-radius: 50%; background: white; transition: .2s; }
[role=switch]:checked { background: #fff8; }
[role=switch]:checked::before { transform: translateX(20px); }
@media (max-width: 1000px) {
  dialog { width: 94%; height: 90%; }
  .settings { gap: 22px; }
}
</style>
