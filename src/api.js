import { services } from './config.js'

async function getJSON(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(6000),
    referrerPolicy: 'no-referrer',
    cache: 'no-store',
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.json()
}

export async function getQuote() {
  const { hitokoto, from } = await getJSON(services.quote)
  if (!hitokoto) throw new Error('一言获取失败')
  return { text: hitokoto, from: from || '無名' }
}

export async function getLocation() {
  const { ip, city, region = '' } = await getJSON(services.location)
  const parts = region.trim().split(/\s+/)
  const last = parts.at(-1)
  // 标准版有时只返回国家和省份, 无法确定城市时交给天气接口定位.
  const direct = /^(北京|上海|天津|重庆|香港|澳门)市?$/.test(last)
  const candidate = parts[2] || (direct || last.endsWith('市') ? last : '')
  return { ip, region, city: city || candidate.replace(/市$/, '') }
}

export async function getWeather(city) {
  const url = new URL(services.weather)
  if (city) url.searchParams.set('city', city)
  const data = await getJSON(url)
  if (!data.weather || data.temperature == null) throw new Error('天气数据获取失败')
  return {
    city: data.city || city,
    summary: `${data.weather} ${data.temperature}℃`,
    wind: [data.wind_direction, data.wind_power].filter(Boolean).join(' '),
  }
}
