import { siteBrand } from './src/config.js'

export default {
  fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/images/icon/favicon.ico') url.pathname = '/favicon.ico'
    if (siteBrand(url.hostname).name === 'yf01') {
      if (url.pathname === '/favicon.ico') url.pathname = '/yf01/favicon.ico'
      else if (url.pathname.startsWith('/brand/')) url.pathname = url.pathname.replace('/brand/', '/yf01/')
    }
    return env.ASSETS.fetch(new Request(url, request))
  },
}
