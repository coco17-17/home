// 这些配置会发送到浏览器. 不要填写 API 密钥或 Cloudflare 令牌.
const author = 'coco17-17'

export const site = {
  author,
  title: author,
  start: '2024-01-02',
  description: '一个建立于 21 世纪的小站，存活于互联网的边缘',
  hello: 'Hello World !',
  welcome: '欢迎来到我的主页',
  contact: '通过这里联系我吧',
  capsuleHello: 'Oops !',
  capsuleText: '哎呀，这都被你发现了（ 再点击一次可关闭 ）',
  repository: 'https://github.com/coco17-17/home',
  metaDescription: '一个默默无闻的主页',
  keywords: [author, '个人主页'],
  themeColor: '#424242',
  fontCss: 'https://s1.hdslb.com/bfs/static/jinkela/long/font/regular.css',
  footerText: 'Ciallo～(∠・ω< )',
  // 没有自己的备案时请改为 null.
  moeIcp: { text: '萌ICP备20278886号', href: 'https://icp.gov.moe/20278886.html' },
}

// 第一组也是本地预览、workers.dev 和未匹配域名的默认值.
// hosts 只填主机名. 可选 name 和 suffix 覆盖自动拆分的站名, moeIcp 覆盖全局备案.
export const domains = [
  { hosts: ['noteloli.click', 'www.noteloli.click', 'h.noteloli.click'] },
  { hosts: ['yf01.top', 'www.yf01.top', 'h.yf01.top'], iconDir: '/yf01' },
]

export const social = [
  { name: '首页', icon: 'candle', tip: '首页', href: '/' },
  { name: 'GitHub', icon: 'github', tip: '去 GitHub 看看', href: 'https://github.com/coco17-17' },
  { name: 'BiliBili', icon: 'bilibili', tip: '(゜-゜)つロ 干杯 ~', href: 'https://bilibili.com' },
  { name: 'Email', icon: 'email', tip: '来封 Email ~', href: 'mailto:' },
  { name: 'X (Twitter)', icon: 'twitter', tip: 'X @mikarox7', href: 'https://x.com/mikarox7' },
]

export const navigation = {
  title: '网站列表',
  pageSize: 6,
  // 构建时自动生成 /links.json. 也可改成远程 JSON 地址, 留空只用下方列表.
  url: '/links.json',
  timeoutMs: 5000,
  links: [
    { name: 'New API', icon: 'code', href: 'https://new-api.teic.top' },
    { name: 'Sub2API', icon: 'server', href: 'https://sub2api.yf01.top' },
    { name: 'List', icon: 'folder', href: 'https://list.yf01.top:8443' },
    { name: '今日热榜', icon: 'fire', href: 'https://hot.vvhan.com' },
  ],
}

export const wallpaper = {
  desktop: 'https://t.alcy.cc/pc',
  mobile: 'https://t.alcy.cc/mp',
  fallback: '/images/background1.jpg',
  timeoutMs: 10000,
}

// url 留空可单独停用接口. fields 右侧为返回的 JSON 字段, 嵌套字段可写成 data.city.
export const services = {
  timeoutMs: 6000,
  location: {
    url: 'https://uapis.cn/api/v1/network/myip',
    fields: { ip: 'ip', city: 'city', region: 'region' },
  },
  weather: {
    url: 'https://uapis.cn/api/v1/misc/weather',
    cityParam: 'city',
    fields: {
      city: 'city', weather: 'weather', temperature: 'temperature',
      windDirection: 'wind_direction', windPower: 'wind_power',
    },
  },
  quote: {
    url: 'https://v1.hitokoto.cn',
    fields: { text: 'hitokoto', from: 'from' },
    fallback: { text: '我的终点，与幸福同在。', from: 'AIR' },
  },
}

// 使用 M.D 格式. 设为空对象可关闭纪念日灰度效果.
export const memorialDays = {
  '4.4': '清明节',
  '5.12': '汶川大地震纪念日',
  '7.7': '中国人民抗日战争纪念日',
  '9.18': '九·一八事变纪念日',
  '12.13': '南京大屠杀死难者国家公祭日',
}
