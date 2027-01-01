export function siteBrand(hostname = '') {
  const domain = hostname.toLowerCase().replace(/^(?:www|h)\./, '')
  return domain === 'yf01.top'
    ? { name: 'yf01', suffix: '.top' }
    : { name: 'noteloli', suffix: '.click' }
}

export const site = {
  ...siteBrand(globalThis.location?.hostname),
  author: 'coco17-17',
  start: '2024-01-02',
  hello: 'Hello World !',
  description: '一个建立于 21 世纪的小站，存活于互联网的边缘',
  extra: '您可在此编写任意内容',
  filing: 'Ciallo～(∠・ω< )',
}

export const social = [
  { name: '首页', icon: 'candle', tip: '首页', href: '/' },
  { name: 'GitHub', icon: 'github', tip: '去 GitHub 看看', href: 'https://github.com/coco17-17' },
  { name: 'BiliBili', icon: 'bilibili', tip: '(゜-゜)つロ 干杯 ~', href: 'https://bilibili.com' },
  { name: 'Email', icon: 'email', tip: '来封 Email ~', href: 'mailto:' },
  { name: 'X (Twitter)', icon: 'twitter', tip: 'X @mikarox7', href: 'https://x.com/mikarox7' },
]

export const wallpaper = {
  desktop: 'https://t.alcy.cc/pc',
  mobile: 'https://t.alcy.cc/mp',
  localCount: 10,
}

export const services = {
  quote: 'https://v1.hitokoto.cn',
  location: 'https://uapis.cn/api/v1/network/myip',
  weather: 'https://uapis.cn/api/v1/misc/weather',
}
