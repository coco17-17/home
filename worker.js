import { siteBrand } from './src/config.js'

export default {
  fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/images/icon/favicon.ico') url.pathname = '/favicon.ico'
    const { iconDir } = siteBrand(url.hostname)
    if (iconDir && (url.pathname === '/favicon.ico' || url.pathname.startsWith('/brand/'))) {
      url.pathname = iconDir + url.pathname.replace(/^\/brand\//, '/')
    }
    return env.ASSETS.fetch(new Request(url, request))
  },
}
