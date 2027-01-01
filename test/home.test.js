import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import { getLocation, getQuote, getWeather } from '../src/api.js'
import { services, siteBrand, social, wallpaper } from '../src/config.js'
import links from '../public/links.json' with { type: 'json' }
import { formatClock, greeting, progress } from '../src/time.js'
import worker from '../worker.js'

test('主域名和 www, h 入口共用站名, 首页链接保持当前域名', () => {
  for (const prefix of ['', 'www.', 'h.']) {
    assert.deepEqual(siteBrand(prefix + 'yf01.top'), { name: 'yf01', suffix: '.top' })
    assert.deepEqual(siteBrand(prefix + 'noteloli.click'), { name: 'noteloli', suffix: '.click' })
  }
  assert.deepEqual(siteBrand('home.icoco.workers.dev'), siteBrand('noteloli.click'))
  assert.equal(social.find(item => item.name === '首页').href, '/')
})

test('各域名的标签页, 旧地址及安装图标使用同一套标识', async () => {
  const env = { ASSETS: { fetch: request => new URL(request.url).pathname } }
  for (const prefix of ['', 'www.', 'h.']) {
    for (const path of ['/favicon.ico', '/images/icon/favicon.ico', '/brand/apple-touch-icon.png', '/brand/192.png', '/brand/512.png']) {
      const icon = path.split('/').pop()
      const request = domain => new Request(`https://${prefix}${domain}${path}`)
      assert.equal(await worker.fetch(request('yf01.top'), env), '/yf01/' + icon)
      assert.equal(await worker.fetch(request('noteloli.click'), env), icon === 'favicon.ico' ? '/favicon.ico' : path)
    }
  }
})

test('首页入口及桌面和移动壁纸配置', () => {
  assert.equal(new Set(links.map(item => item.href)).size, links.length)
  for (const { name, href } of links) {
    assert.ok(name.trim())
    assert.match(new URL(href).protocol, /^https?:$/)
  }
  assert.equal(wallpaper.desktop, 'https://t.alcy.cc/pc')
  assert.equal(wallpaper.mobile, 'https://t.alcy.cc/mp')
  assert.ok(existsSync(new URL('../public' + wallpaper.fallback, import.meta.url)))
})

test('根据 myip 地区查询城市, 保留零度和接口自带的风力单位', async t => {
  const ip = '192.0.2.5'
  const region = '中国  安徽省 合肥市 蜀山区'
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(options.cache, 'no-store')
    if (url === 'https://uapis.cn/api/v1/network/myip') return Response.json({ ip, region })
    assert.equal(url.origin + url.pathname, 'https://uapis.cn/api/v1/misc/weather')
    assert.deepEqual([...url.searchParams], [['city', '合肥']])
    return Response.json({ city: '合肥', weather: '晴', temperature: 0, wind_direction: '东风', wind_power: '2级' })
  })
  const info = await getLocation()
  assert.deepEqual(info, { ip, region, city: '合肥' })
  assert.deepEqual(await getWeather(info.city), { city: '合肥', summary: '晴 0℃', wind: '东风 2级' })
})

test('仅有省份时使用天气接口自动定位, 支持负温度和微风', async t => {
  t.mock.method(globalThis, 'fetch', async url => {
    if (url === services.location) return Response.json({ region: '中国 吉林省' })
    assert.equal(String(url), services.weather)
    return Response.json({ city: '长春', weather: '阴', temperature: -1.5, wind_power: '微风' })
  })
  const info = await getLocation()
  assert.equal(info.city, '')
  const weather = await getWeather(info.city)
  assert.equal(weather.summary, '阴 -1.5℃')
  assert.equal(weather.wind, '微风')
})

test('无效天气数据和外部服务异常能被页面捕获', async t => {
  t.mock.method(globalThis, 'fetch', async url =>
    String(url) === services.weather ? Response.json({}) : new Response(null, { status: 503 }),
  )
  await assert.rejects(getWeather(), /天气数据获取失败/)
  await assert.rejects(getQuote(), /503/)
  await assert.rejects(getLocation(), /503/)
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
