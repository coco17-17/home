# coco17-17

这里是我的个人小站, 收着常用的网站, 也留了一角给今天的天气和一句偶遇的话.

[noteloli.click](https://noteloli.click/) 和 [yf01.top](https://yf01.top/) 共用一套 Vue 3 主页, 通过 Cloudflare Workers 部署. 本地壁纸, 字体和社交图标沿用此前 Cloudflare Pages 部署中的资源.

## 本地开发

```sh
nvm install
nvm use
pnpm install --frozen-lockfile
pnpm dev
```

## 测试和生产构建

```sh
pnpm test
pnpm build
pnpm preview
```

生产构建输出到 `dist/`, 包含 PWA 清单和 Service Worker. 第一次联网访问并缓存完成后可离线打开主页.

## Cloudflare Workers

项目使用 [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) 直接托管 `dist/`. 生产 Worker 为 `home`, 连接 GitHub 仓库 `coco17-17/home` 的 `main` 分支. `wrangler.jsonc` 让 Wrangler 在部署前调用 `pnpm run build`. IP 和天气请求由浏览器发出, 以便使用访客的出口 IP 定位.

运行以下命令可在本地分别完成发布预检和 Workers 预览, 不会上传文件.

```sh
pnpm worker:check
pnpm worker:dev
```

预览地址为 [http://127.0.0.1:8799](http://127.0.0.1:8799). `worker:dev` 在启动时构建一次. 编辑 Vue 组件时使用 `pnpm dev` 获取热更新.

入口和 `sw.js` 会重新验证缓存, 带内容哈希的 `/assets/*` 使用一年的不可变缓存. 导航到未匹配路径时返回首页.

推送到 `main` 会触发 Cloudflare Workers Builds. 手动发布时应先登录并核对目标账户, 再运行 `pnpm worker:deploy`. 域名和路由在 Cloudflare 控制台管理.

两组域名共用一个 Worker. `yf01.top` 及其 `www`, `h` 入口显示 `yf01.top`, 使用蓝绿色 Y 图标. `noteloli.click` 及其 `www`, `h` 入口显示 `noteloli.click`, 使用粉紫色 N 图标. 本地和 workers.dev 预览默认使用 N. 首页和页脚作者链接始终回到当前域名的根目录.

浏览器标签页, 加载画面和应用名称统一显示 `coco17-17`. 首页大字由浏览器根据域名选择. `worker.js` 复用同一规则提供标签页和应用图标. 单独托管 `dist/` 时没有 Worker, 图标默认使用 N.

## 修改内容

| 文件 | 用途 |
| --- | --- |
| `src/config.js` | 标题文字, 简介, 建站日期, 社交地址, 壁纸和接口地址 |
| `public/links.json` | 右侧网站列表, 按数组顺序显示 |
| `index.html`, `vite.config.js` | 页面标题, 搜索描述, PWA 名称与图标 |
| `icons/`, `public/favicon.ico`, `public/brand/`, `public/yf01/` | 图标矢量源文件及两套浏览器和应用图标 |
| `src/components/Profile.vue`, `src/style.css` | 个人信息, 字体, 布局和响应式样式 |
| `src/App.vue` | 页脚文字和萌ICP备20278886号链接 |
| `public/images/`, `public/font/` | 本地壁纸, 图标和字体 |
| `src/api.js`, `src/components/Clock.vue` | IP 地区, 天气查询和显示 |
| `public/_headers` | 静态站点响应头 |

网站列表在打开主页时读取 `/links.json`. 每个入口有 `name` (名称), `href` (完整网址) 和 `icon` (可选图标). 图标可选 `code`, `server`, `folder`, `fire`, 省略时使用链接图标. 每页最多 6 项, 4 项时自动排成两行两列. 修改 `public/links.json` 并推送到 `main` 后, 等待 Worker 发布完成再刷新主页. 网络异常时使用构建时的列表.

原站 Email 入口只配置了 `mailto:`, 可在 `src/config.js` 的 `social` 中填写收件地址. 首页 GitHub 图标指向 [coco17-17](https://github.com/coco17-17), X 图标指向 [@mikarox7](https://x.com/mikarox7), 设置页的源码入口指向项目仓库. BiliBili 沿用原站的公共首页地址.

## 交互

- 桌面点击简介打开时光胶囊, 点击右上方齿轮修改壁纸, 建站时长和底栏模糊. 鼠标中键点击空白处可切换壁纸预览, Esc 返回.
- 手机点击底部菜单打开网站列表, 点击顶部域名可在时钟与一言之间切换. 点击一言可重新获取.
- 点击天气可查看本次访问的出口 IP 和地区, 也可重新查询. 位置是 IP 的大致归属地, 使用代理时可能显示代理所在地区.
- 偏好保存在浏览器 localStorage 的 `data` 键中. IP, 地区和天气查询结果不写入本地存储.

## 外部服务

- 随机动漫模式默认开启. 宽度超过 720px 请求 [桌面壁纸](https://t.alcy.cc/pc), 其余请求 [手机壁纸](https://t.alcy.cc/mp). 远程图片加载期间和失败时保留本地壁纸. 默认壁纸可手选 10 张本地图, 每日一图和随机风景也使用本地图库.
- [UAPI myip](https://uapis.cn/en/docs/api-reference/get-network-myip) 返回访客 IP 和地区. 按 [天气接口文档](https://uapis.cn/en/docs/api-reference/get-misc-weather) 使用城市名查询天气, 无法确定城市或查询失败时尝试无参数定位. 浏览器直接请求 UAPI, 不需要在项目中配置密钥.
- [一言](https://v1.hitokoto.cn) 请求失败时保留当前句子. 正文字体使用原站的 HarmonyOS 外部样式, 不可用时回退到系统字体.
