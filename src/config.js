import { domains, site as defaults } from '../home.config.js'

export { memorialDays, navigation, services, social, wallpaper } from '../home.config.js'

export function isWebLink(url) {
  if (typeof url !== 'string' || url.includes('\\')) return false
  if (url.startsWith('/')) return !url.startsWith('//')
  return /^https?:\/\//i.test(url) && URL.canParse(url)
}

export function siteBrand(hostname = '', groups = domains) {
  const host = hostname.toLowerCase().replace(/\.$/, '')
  const group = groups.find(({ hosts }) => hosts.some(value => value.toLowerCase() === host)) || groups[0]
  const [first, ...rest] = (group.hosts[0] || '').split('.')
  return {
    name: group.name ?? first,
    suffix: group.suffix ?? (rest.length ? '.' + rest.join('.') : ''),
    iconDir: group.iconDir || '',
    moeIcp: group.moeIcp === undefined ? defaults.moeIcp : group.moeIcp,
  }
}

export const site = globalThis.location ? { ...defaults, ...siteBrand(location.hostname) } : defaults
