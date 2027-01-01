# Home

[![一键部署到 Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/coco17-17/home)

一个可通过配置文件支持多域名的 Vue 3 个人主页. 同一个 Cloudflare Worker 可以按域名切换站名, 图标和萌 ICP 备案. 页面包含动态导航, 随机壁纸, 一言, 本地时间, 天气和 IP 归属地.

**Fork 后只改 [home.config.js](./home.config.js) 就能使用默认部署方案.** 可以直接在 GitHub 网页编辑, 不需要本地安装 Node.js, 配置数据库或提交 Cloudflare 密钥.

[快速部署](#快速部署) · [多域名](#多域名) · [配置速查](#配置速查) · [接口适配](#接口适配) · [本地开发](#本地开发)

## 快速部署

### 一键部署到 Cloudflare Workers

点击顶部的 **Deploy to Cloudflare** 按钮, 按提示连接 GitHub, 确认新仓库和 Worker 的名称后部署. 首次部署使用本仓库的默认配置. 请在新仓库中按[首次修改](#首次修改)替换个人信息和备案, 提交后会自动重新部署.

### 先修改配置再部署

1. 在 GitHub 点击 **Fork**, 打开自己账号下的仓库.
2. 编辑根目录的 [home.config.js](./home.config.js), 按下表替换示例内容, 提交到 `main`.
3. 登录自己的 [Cloudflare 控制台](https://dash.cloudflare.com/), 进入 **Workers & Pages**, 选择创建应用并连接 GitHub, 选中刚刚 Fork 的仓库.
4. 使用下方构建参数部署. 构建成功后打开控制台提供的 `workers.dev` 地址, 检查标题, 社交链接和页脚. 之后推送到生产分支会自动重新部署.

### 首次修改

| 配置项 | 要改什么 |
| --- | --- |
| `author` | 改为自己的名字. 默认同时用于网页标题, 加载画面, 应用名和页脚 |
| `site` | 修改建站日期 `start`, 简介 `description`, 搜索摘要 `metaDescription` 和页脚 `footerText` |
| `site.moeIcp` | 没有自己的备案就填 `null`. 有备案时同时替换 `text` 和 `href` |
| `domains` | 替换为自己的域名. 暂时只用 workers.dev 可以使用下方单站示例 |
| `social` | 改为自己的 GitHub, 邮箱和社交链接, 删除不用的项 |
| `navigation.links` | 替换右侧网站列表. 如果不需要导航, 可以填空数组 |

暂时没有域名时, 将配置文件中原有的整个 `domains` 段替换为以下内容. 这样首页大字会直接使用文件顶部的 `author`, 无需重复填写. 其余配置保留.

```js
export const domains = [
  { hosts: [], name: author, suffix: '', moeIcp: null },
]
```

### Cloudflare 构建参数

| 设置 | 值 |
| --- | --- |
| 项目类型 | Workers |
| Worker 名称 | `home`, 与 [wrangler.jsonc](./wrangler.jsonc) 的 `name` 一致 |
| 生产分支 | `main` |
| 根目录 | `/` |
| 构建命令 | 留空 |
| 部署命令 | `pnpm exec wrangler deploy` |
| 构建变量和密钥 | 默认无需添加 |

Wrangler 部署前会自动运行 `pnpm run build`, 将 `dist/` 作为静态资源上传. 控制台的构建命令留空可以避免重复构建. 如果自己的账号已有同名 Worker, 请先把 [wrangler.jsonc](./wrangler.jsonc) 的 `name` 改为未占用的名称, 再用相同名称创建项目. 详见 [Workers Builds 配置](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/).

部署后打开站点的 `/links.json` 可以核对实际发布的导航. 修改导航只需编辑 `navigation.links`, 旧版的 `public/links.json` 已改为构建时生成. 设为外部导航地址时, 这里仍然显示本地备用列表.

## 多域名

修改 `domains` 数组即可添加站点, 不需要改 Vue 组件或 Worker 代码. 例如, 第一个站点同时使用主域名和 www, 第二个站点使用不同的图标, 第三个站点自定义显示文字.

```js
export const domains = [
  { hosts: ['example.com', 'www.example.com'] },
  { hosts: ['example.org', 'h.example.org'], iconDir: '/yf01', moeIcp: null },
  { hosts: ['notes.example.com'], name: 'Notes', suffix: '.lab' },
]
```

- `hosts` 填写完整主机名, 不加协议, 端口, 路径或通配符. 按主机名精确匹配, 忽略大小写. 未匹配的地址和本地预览使用第一组.
- 默认将每组第一个主机名的首段显示为大字, 剩余部分显示为小字. 可通过 `name` 和 `suffix` 覆盖. 标签页和应用名由全局 `site.title` 控制.
- 省略 `moeIcp` 时继承全局备案. 单个站点可填 `null` 隐藏, 或填 `{ text: '自己的备案号', href: 'https://example.com/record' }` 覆盖.
- 省略 `iconDir` 时使用 [默认标签图标](./public/favicon.ico) 和 [应用图标](./public/brand/). 内置另一组图标位于 [public/yf01/](./public/yf01/). 添加新图标时, 把 `favicon.ico`, `apple-touch-icon.png` (180×180), `192.png`, `512.png` 放到同一目录, 例如 `public/blue/`, 然后填 `iconDir: '/blue'`.

**配置文件负责选择显示内容.** 使用自己的域名还需在 Cloudflare 的 Worker 设置中打开 **域和路由**, 把每个实际访问的主机名绑定到该 Worker. 新域名可用 [自定义域](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), 已有网站请先确认 [路由规则](https://developers.cloudflare.com/workers/configuration/routing/routes/) 的覆盖范围.

## 配置速查

所有站点内容都在 [home.config.js](./home.config.js). 修改后提交即可触发构建.

| 配置 | 作用 |
| --- | --- |
| `site.title`, `site.keywords`, `site.themeColor` | 标签页标题, 搜索关键词, 浏览器和应用主题色 |
| `site.hello`, `site.welcome`, `site.contact` | 简介标题, 欢迎语和社交提示. 欢迎语为空时不弹出问候 |
| `site.capsuleHello`, `site.capsuleText` | 点击简介打开时光胶囊后显示的文字 |
| `site.repository` | 时光胶囊右上角的 GitHub 仓库地址, 留空隐藏按钮. 首页的个人 GitHub 链接由 `social` 单独配置 |
| `site.fontCss` | 外部字体样式地址, 留空只用本地和系统字体 |
| `social` | 每项包含 `name`, `href`, `icon`, 可选 `tip`. 图标对应 [public/images/icon/](./public/images/icon/) 下的 PNG 文件名, 省略扩展名. 支持 `mailto:` 和站内路径 |
| `navigation` | 列表标题 `title`, 每页条数 `pageSize` (1 到 6), 动态地址 `url`, 请求超时 `timeoutMs` 和列表 `links` |
| `wallpaper` | 桌面 `desktop`, 手机 `mobile`, 默认图 `fallback` 和超时 `timeoutMs` |
| `services` | IP 归属地 `location`, 天气 `weather`, 一言 `quote` 和接口超时 `timeoutMs` |
| `memorialDays` | 纪念日灰度效果和提示, 按 `M.D` 填写, 设为 `{}` 即可关闭 |

### 网站列表

构建会从 `navigation.links` 自动生成 `/links.json`. 每次打开页面先显示内置列表, 再请求 `navigation.url` 更新. 请求失败或离线时保留内置列表. 设置 `url: ''` 可以停止请求, 也可改用自己的 JSON 地址.

远程 JSON 与内置列表结构相同. 图标支持 `code`, `server`, `folder`, `fire`, 未指定时使用链接图标.

```json
[
  { "name": "博客", "href": "https://blog.example.com", "icon": "code" },
  { "name": "文件", "href": "https://files.example.com", "icon": "folder" }
]
```

### 壁纸和离线访问

宽度不超过 720px 使用手机壁纸, 其余使用桌面壁纸. 两个地址可以分别留空. 先显示本地默认图, 随机图片成功加载后再淡入. 网络失败, 图片损坏或超过默认 10 秒时继续使用默认图. `fallback` 填写相对 `public/` 的根路径, 如 `/images/background1.jpg`.

首次访问并完成离线缓存后, 可离线打开主页. 桌面端点击简介查看时光胶囊, 鼠标中键点击空白处预览壁纸, Esc 返回. 手机端点击底部按钮打开网站列表, 点击顶部站名切换时间和一言.

## 接口适配

接口由访客浏览器发起 GET 请求. 跨域接口需要允许你的网页来源. **配置会随前端代码公开, 请勿填写私钥、API 密钥或 Cloudflare 令牌.** 需要保密认证时请使用自己的服务端代理.

| 配置 | 默认行为 | 留空 `url` 后 |
| --- | --- | --- |
| `services.location` | [UAPI IP 归属地](https://uapis.cn/en/docs/api-reference/get-network-myip) 提供 IP, 地区和城市 | 跳过 IP 查询, 天气请求不传城市 |
| `services.weather` | [UAPI 天气](https://uapis.cn/en/docs/api-reference/get-misc-weather) 按城市查询, 无法确定城市时尝试无参查询 | 只显示可用的地区信息 |
| `services.quote` | [一言](https://hitokoto.cn/) 提供文字和出处, 点击可换一句 | 显示 `fallback` 中的固定文字 |

更换接口时, 修改对应的 `url` 和 `fields`. 保留字段左侧的名称, 将右侧改为返回 JSON 中的路径. 天气需要映射 `weather` 和 `temperature`, 一言需要映射 `text`. 例如接口返回 `{"data":{"line":"早安","book":"日记"}}`, 可将 `services.quote` 改为以下对象.

```js
quote: {
  url: 'https://api.example.com/quote',
  fields: { text: 'data.line', from: 'data.book' },
  fallback: { text: '早安', from: '日记' },
},
```

天气接口的 `cityParam` 控制查询参数名, 默认是 `city`, 留空则不传城市. 所有 `timeoutMs` 单位均为毫秒. 目前支持 GET 和 JSON 字段映射, 其他请求协议或数据转换需调整 [src/api.js](./src/api.js).

如果希望只用本地资源, 将三个接口的 `url`, `site.fontCss`, `wallpaper.desktop`, `wallpaper.mobile` 和 `navigation.url` 全部设为 `''`. 页面会使用本地壁纸, 一言备用文字和内置导航, 同时保留日期与时钟. IP 和地区不会写入浏览器存储.

## 本地开发

项目用 [.nvmrc](./.nvmrc) 和 [package.json](./package.json) 固定 Node.js 和 pnpm 版本. 在仓库根目录运行以下命令.

```sh
nvm install
nvm use
pnpm install --frozen-lockfile
pnpm check:config
pnpm dev
```

| 命令 | 用途 |
| --- | --- |
| `pnpm test` | 运行单元测试 |
| `pnpm build` | 校验配置并生成 `dist/` |
| `pnpm worker:check` | 使用 Wrangler 本地预检, 不上传 |
| `pnpm worker:dev` | 在 [127.0.0.1:8799](http://127.0.0.1:8799) 预览 Worker 的分域名图标和页面 |
| `pnpm worker:deploy` | 手动部署, 请先用 `pnpm exec wrangler login` 登录自己的账号, 用 `pnpm exec wrangler whoami` 核对账号 |

如果构建提示 `home.config.js` 配置错误, 按字段路径检查重复域名, 网址, 备案信息和本地资源路径. 更新后仍看到旧版页面时, 等待离线缓存更新再刷新一次.

## 项目参考

[imsyy/home](https://github.com/imsyy/home)

## 许可证

本项目的原创代码采用 [MIT License](https://github.com/coco17-17/home/blob/main/LICENSE). 第三方依赖, 壁纸, 字体和图标仍遵循各自的许可. 对外发布前请确认素材授权或替换为自己的资源.
