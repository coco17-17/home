import { services } from './config.js'

async function getFields(source, url = source.url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(services.timeoutMs),
    referrerPolicy: 'no-referrer',
    cache: 'no-store',
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const data = await response.json()
  return Object.fromEntries(Object.entries(source.fields).map(([key, path]) => [
    key, path.split('.').reduce((value, part) => value?.[part], data),
  ]))
}

export async function getQuote(source = services.quote) {
  const { text, from } = await getFields(source)
  if (!text) throw new Error('一言获取失败')
  return { text, from: from || '無名' }
}

export async function getLocation(source = services.location) {
  const { ip, city, region = '' } = await getFields(source)
  const parts = region.trim().split(/\s+/)
  const last = parts.at(-1)
  // 标准版有时只返回国家和省份, 无法确定城市时交给天气接口定位.
  const direct = /^(北京|上海|天津|重庆|香港|澳门)市?$/.test(last)
  const candidate = parts[2] || (direct || last.endsWith('市') ? last : '')
  return { ip, region, city: city || candidate.replace(/市$/, '') }
}

export async function getWeather(city, source = services.weather) {
  const url = new URL(source.url, globalThis.location?.origin)
  if (city && source.cityParam) url.searchParams.set(source.cityParam, city)
  const data = await getFields(source, url)
  if (!data.weather || data.temperature == null) throw new Error('天气数据获取失败')
  return {
    city: data.city || city,
    summary: `${data.weather} ${data.temperature}℃`,
    wind: [data.windDirection, data.windPower].filter(Boolean).join(' '),
  }
}
