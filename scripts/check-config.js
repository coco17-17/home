import { existsSync } from 'node:fs'
import { domains, navigation, services, site, social, wallpaper } from '../home.config.js'
import { isWebLink } from '../src/config.js'

function check(ok, field, hint) {
  if (!ok) throw new Error(`home.config.js 中的 ${field} ${hint}`)
}

function checkUrl(url, field) {
  check(isWebLink(url), field, '需要 HTTP(S) 网址或以 / 开头的站内路径')
}

function asset(path, field) {
  check(path.startsWith('/') && !path.includes('..') && existsSync(new URL('../public' + path, import.meta.url)),
    field, `找不到本地文件 public${path}`)
}

function checkIcp(icp, field) {
  if (icp == null) return
  check(icp.text?.trim(), field, '请填写 text 和 href, 或设为 null')
  checkUrl(icp.href, field + '.href')
}

check(site.title?.trim() && site.author?.trim(), 'site', '需要填写 title 和 author')
check(/^\d{4}-\d{2}-\d{2}$/.test(site.start) && !Number.isNaN(Date.parse(site.start)), 'site.start', '需要 YYYY-MM-DD 日期')
checkIcp(site.moeIcp, 'site.moeIcp')
if (site.repository) checkUrl(site.repository, 'site.repository')
if (site.fontCss) checkUrl(site.fontCss, 'site.fontCss')

check(domains.length, 'domains', '至少需要一组站名作为默认值')
const hosts = new Set()
for (const [i, group] of domains.entries()) {
  const key = `domains[${i}]`
  check(Array.isArray(group.hosts) && (group.hosts.length || (i === 0 && group.name?.trim())),
    key, '需要 hosts 数组, 默认组使用空数组时需要指定 name')
  for (const host of group.hosts) {
    check(/^[\w.-]+$/.test(host) && !host.endsWith('.'), key, `请只填主机名, 检查 ${host}`)
    check(!hosts.has(host.toLowerCase()), key, `重复配置了 ${host}`)
    hosts.add(host.toLowerCase())
  }
  checkIcp(group.moeIcp, key + '.moeIcp')
  if (group.iconDir) {
    for (const file of ['favicon.ico', 'apple-touch-icon.png', '192.png', '512.png']) {
      asset(`${group.iconDir}/${file}`, key + '.iconDir')
    }
  }
}

for (const [i, item] of social.entries()) {
  const key = `social[${i}]`
  check(item.name?.trim(), key, '缺少 name')
  if (!item.href?.startsWith('mailto:')) checkUrl(item.href, key + '.href')
  asset(`/images/icon/${item.icon}.png`, key + '.icon')
}
check(Number.isInteger(navigation.pageSize) && navigation.pageSize >= 1 && navigation.pageSize <= 6,
  'navigation.pageSize', '需要 1 到 6 之间的整数')
if (navigation.url) checkUrl(navigation.url, 'navigation.url')
const links = new Set()
for (const [i, item] of navigation.links.entries()) {
  check(item.name?.trim(), `navigation.links[${i}]`, '缺少 name')
  checkUrl(item.href, `navigation.links[${i}].href`)
  check(!links.has(item.href), `navigation.links[${i}]`, `重复配置了 ${item.href}`)
  links.add(item.href)
}

for (const [name, config] of Object.entries({ navigation, services, wallpaper })) {
  check(Number.isSafeInteger(config.timeoutMs) && config.timeoutMs > 0, name + '.timeoutMs', '需要正整数毫秒数')
}
for (const key of ['location', 'weather', 'quote']) {
  const source = services[key]
  if (!source.url) continue
  checkUrl(source.url, `services.${key}.url`)
  for (const [name, path] of Object.entries(source.fields)) {
    check(typeof path === 'string' && path.trim(), `services.${key}.fields.${name}`, '需要 JSON 字段路径')
  }
}
for (const device of ['desktop', 'mobile']) {
  if (wallpaper[device]) checkUrl(wallpaper[device], 'wallpaper.' + device)
}
asset(wallpaper.fallback, 'wallpaper.fallback')
