import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import { getLocation, getQuote, getWeather } from '../src/api.js'
import { siteBrand, wallpaper } from '../src/config.js'
import { domains, site } from '../home.config.js'
import { formatClock, greeting, progress } from '../src/time.js'
import worker from '../worker.js'

test('任意域名分组, 多段后缀, 精确匹配及独立备案', () => {
  const groups = [
    { hosts: [], name: 'Default' },
    { hosts: ['example.org.uk', 'blog.example.org.uk'], iconDir: '/blog', moeIcp: null },
    { hosts: ['example.com'], name: 'My Site', suffix: '', moeIcp: { text: '备案', href: '/' } },
  ]
  assert.deepEqual(siteBrand('BLOG.EXAMPLE.ORG.UK.', groups), {
    name: 'example', suffix: '.org.uk', iconDir: '/blog', moeIcp: null,
  })
  assert.equal(siteBrand('unknown.example.org.uk', groups).name, 'Default')
  assert.equal(siteBrand('example.com', groups).moeIcp.text, '备案')
  assert.equal(siteBrand('example.com', groups).suffix, '')
  assert.equal(siteBrand('localhost', groups).moeIcp, site.moeIcp)
})

test('各域名的标签页, 旧地址及安装图标使用同一套标识', async () => {
  const env = { ASSETS: { fetch: request => new URL(request.url).pathname } }
  for (const { hosts, iconDir } of domains) {
    const host = hosts[0] || 'localhost'
    for (const path of ['/favicon.ico', '/images/icon/favicon.ico', '/brand/apple-touch-icon.png', '/brand/192.png', '/brand/512.png']) {
      const icon = path.split('/').pop()
      const fallback = icon === 'favicon.ico' ? '/favicon.ico' : path
      const result = await worker.fetch(new Request(`https://${host}${path}`), env)
      assert.equal(result, iconDir ? iconDir + '/' + icon : fallback)
      assert.ok(existsSync(new URL('../public' + result, import.meta.url)))
    }
  }
})

test('默认壁纸能从本地加载', () => {
  assert.ok(existsSync(new URL('../public' + wallpaper.fallback, import.meta.url)))
})

const locationApi = { url: 'https://example.org/ip', fields: { ip: 'ip', city: 'city', region: 'region' } }
const weatherApi = {
  url: 'https://example.org/weather', cityParam: 'city',
  fields: { city: 'city', weather: 'weather', temperature: 'temperature', windDirection: 'wind_direction', windPower: 'wind_power' },
}
const quoteApi = { url: 'https://example.org/quote', fields: { text: 'data.line', from: 'data.author' } }

test('自定义接口支持嵌套字段和城市参数, 保留网址原有查询参数', async t => {
  t.mock.method(globalThis, 'fetch', async url => {
    if (url === quoteApi.url) return Response.json({ data: { line: 'Hello', author: 'World' } })
    if (url === locationApi.url) return Response.json({ result: { place: '杭州' } })
    assert.equal(url.searchParams.get('place'), '杭州')
    assert.equal(url.searchParams.get('lang'), 'zh')
    return Response.json({ data: { forecast: '多云', t: 0 } })
  })
  assert.deepEqual(await getQuote(quoteApi), { text: 'Hello', from: 'World' })
  const { city } = await getLocation({ ...locationApi, fields: { city: 'result.place' } })
  const weather = await getWeather(city, {
    url: weatherApi.url + '?lang=zh', cityParam: 'place', fields: { weather: 'data.forecast', temperature: 'data.t' },
  })
  assert.deepEqual(weather, { city: '杭州', summary: '多云 0℃', wind: '' })
})

test('根据 myip 地区查询城市, 保留零度和接口自带的风力单位', async t => {
  const ip = '192.0.2.5'
  const region = '中国 安徽省 合肥市'
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(options.cache, 'no-store')
    if (url === locationApi.url) return Response.json({ ip, region })
    assert.equal(url.origin + url.pathname, weatherApi.url)
    assert.deepEqual([...url.searchParams], [['city', '合肥']])
    return Response.json({ city: '合肥', weather: '晴', temperature: 0, wind_direction: '东风', wind_power: '2级' })
  })
  const info = await getLocation(locationApi)
  assert.deepEqual(info, { ip, region, city: '合肥' })
  assert.deepEqual(await getWeather(info.city, weatherApi), { city: '合肥', summary: '晴 0℃', wind: '东风 2级' })
})

test('仅有省份时使用天气接口自动定位, 支持负温度和微风', async t => {
  t.mock.method(globalThis, 'fetch', async url => {
    if (url === locationApi.url) return Response.json({ region: '中国 吉林省' })
    assert.equal(String(url), weatherApi.url)
    return Response.json({ city: '长春', weather: '阴', temperature: -1.5, wind_power: '微风' })
  })
  const info = await getLocation(locationApi)
  assert.equal(info.city, '')
  const weather = await getWeather(info.city, weatherApi)
  assert.equal(weather.summary, '阴 -1.5℃')
  assert.equal(weather.wind, '微风')
})

test('无效天气数据和外部服务异常能被页面捕获', async t => {
  t.mock.method(globalThis, 'fetch', async url =>
    String(url) === weatherApi.url ? Response.json({}) : new Response(null, { status: 503 }),
  )
  await assert.rejects(getWeather('', weatherApi), /天气数据获取失败/)
  await assert.rejects(getQuote(quoteApi), /503/)
  await assert.rejects(getLocation(locationApi), /503/)
})

test('午夜切换日期, 闰年按 366 天计算, 星期一为一周起点', () => {
  const now = new Date(2024, 0, 1)
  assert.deepEqual(formatClock(now), {
    date: '2024-01-01', label: '2024 年 01 月 01 日', weekday: '星期一', time: '00:00:00',
  })
  assert.deepEqual(progress(now).map(period => period.remaining), [24, 7, 31, 366])
  assert.deepEqual(progress(new Date(2024, 1, 29, 23)).map(period => period.passed), [23, 3, 28, 59])
  assert.equal(greeting(12), '中午好')
})
