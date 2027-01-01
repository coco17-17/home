const pad = value => String(value).padStart(2, '0')

export function formatClock(now) {
  const day = [now.getFullYear(), pad(now.getMonth() + 1), pad(now.getDate())]
  return {
    date: day.join('-'),
    label: `${day[0]} 年 ${day[1]} 月 ${day[2]} 日`,
    weekday: '星期' + '日一二三四五六'[now.getDay()],
    time: [now.getHours(), now.getMinutes(), now.getSeconds()].map(pad).join(':'),
  }
}

export function progress(now) {
  const year = now.getFullYear()
  const month = now.getMonth()
  const date = now.getDate()
  const days = (m, d) => (Date.UTC(year, m, d) - Date.UTC(year, 0, 1)) / 86400000
  return [
    ['今日', now.getHours(), 24, '小时'],
    ['本周', (now.getDay() + 6) % 7, 7, '天'],
    ['本月', date - 1, new Date(year, month + 1, 0).getDate(), '天'],
    ['本年', days(month, date), days(12, 1), '天'],
  ].map(([name, passed, total, unit]) => ({
    name, passed, unit, remaining: total - passed,
    percent: Number((passed / total * 100).toFixed(2)),
  }))
}

export function siteAge(start, now) {
  const [year, month, day] = start.split('-').map(Number)
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  let months = (now.getFullYear() - year) * 12 + now.getMonth() + 1 - month
  if (now.getDate() < day) months--
  const days = (today - Date.UTC(year, month - 1 + months, day)) / 86400000
  const years = Math.floor(months / 12)
  return [years && years + ' 年', months % 12 && months % 12 + ' 月', days + ' 天']
    .filter(Boolean).join(' ')
}

export function greeting(hour) {
  return ['凌晨好', '早上好', '上午好', '中午好', '下午好', '傍晚好', '晚上好', '夜深了'][
    [6, 9, 12, 14, 17, 19, 22, 24].findIndex(limit => hour < limit)
  ]
}
