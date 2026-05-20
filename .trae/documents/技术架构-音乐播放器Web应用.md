## 1. 架构设计

```mermaid
flowchart TB
  U["用户浏览器"] --> N["Next.js 15 应用（App Router）"]
  N --> UI["UI 层（页面/组件）"]
  N --> S["状态层（Zustand）"]
  N --> D["数据层（mock 数据 + 请求封装）"]
  D --> API["Route Handlers（/app/api/*）"]
  D --> EXT["未来真实后端（占位）"]
```

目标：
- 以 Next.js App Router 实现路由、布局与可部署构建
- 以 Tailwind CSS + shadcn/ui 复刻原型 UI 与交互
- 以 Route Handlers 提供 mock API，页面通过统一的 data client 获取数据，后续替换为真实后端只需改动数据层

## 2. 技术说明
- 前端框架：Next.js@15 + React + TypeScript
- 样式方案：Tailwind CSS + CSS Variables（用于主题色与阴影等 token）
- 组件库：shadcn/ui（基于 Radix，保持可访问性）
- 图标：lucide-react
- 状态管理：zustand（全局播放状态、队列、收藏态等）
- 表单与校验：优先使用原生与 shadcn 组件；如后续需要复杂表单，可引入 react-hook-form（本期先不强依赖）
- 动效：CSS 动画 +（可选）framer-motion（如项目已引入则使用，否则以 CSS 为主）
- Mock 数据：本地静态数据 + Next Route Handlers 返回 JSON（便于模拟真实请求）
- 部署：Vercel（默认适配），同时兼容 GitHub 托管

## 3. 路由定义
采用 App Router：
| 路由 | 用途 |
|---|---|
| / | 推荐（首页） |
| /charts | 榜单 |
| /search | 搜索 |
| /me | 个人中心 |
| /playlist/[id] | 歌单详情 |
| /player | 正在播放 |
| /library/[type] | 通用列表页（历史/收藏/下载/本地） |

说明：
- 底部 TabBar 为全局布局的一部分（除 /player 可选择隐藏或保持一致，按原型实现）
- Mini Player 作为全局组件，除 /player 页面外常驻底部（在 TabBar 之上）

## 4. API 定义（mock，占位）
基于 Route Handlers 输出 JSON，前端通过 `src/lib/apiClient.ts`（占位）统一请求：

### 4.1 数据类型（TypeScript）
- Song
  - id: string
  - title: string
  - artist: string
  - durationSec: number
  - coverUrl: string
  - tags?: string[]
- Playlist
  - id: string
  - title: string
  - subtitle?: string
  - coverUrl: string
  - playCount: number
  - songs: Song[]
- Chart
  - id: string
  - title: string
  - badge?: string
  - coverUrl: string
  - topSongs: Array<{ title: string; artist: string }>

### 4.2 接口列表
| Method | Path | 用途 |
|---|---|---|
| GET | /api/home | 首页推荐数据（今日推荐/最近播放/猜你喜欢） |
| GET | /api/charts?tab=all\|area\|genre\|global | 榜单页数据 |
| GET | /api/playlists/[id] | 歌单详情（含歌曲列表） |
| GET | /api/search?q=xxx | 搜索结果（歌曲/歌单） |
| GET | /api/me | 个人中心信息与统计 |
| GET | /api/library?type=history\|liked\|downloads\|local | 通用列表页数据 |

返回结构约定：
- `{"data": ..., "error": null}`
- 错误时：`{"data": null, "error": {"message": "...", "code": "..."}}`

## 5. 状态管理设计
使用 zustand 建立 `playerStore`：
- 当前播放曲目（currentSong）
- 播放状态（isPlaying）
- 进度（positionSec、durationSec）
- 播放模式（loop/shuffle）
- 播放队列（queue、queueIndex）
- 收藏状态（likedSongIds、likedPlaylistIds）

原则：
- UI 状态（弹窗开关、当前 tab 等）优先局部状态
- 播放相关、跨页面共享状态进 store
- 与 API 对接时只需在 data client 层替换请求实现，不破坏 UI/状态层

## 6. 目录结构约定
| 目录/文件 | 说明 |
|---|---|
| app/ | Next.js App Router（页面、布局、Route Handlers） |
| app/(tabs)/ | 推荐/榜单/搜索/我的等 Tab 页面分组（按需） |
| app/player/ | 正在播放 |
| app/playlist/[id]/ | 歌单详情 |
| app/api/ | mock API（Route Handlers） |
| src/components/ | 通用组件（TabBar、MiniPlayer、卡片、列表项等） |
| src/features/ | 以业务域拆分（home、charts、playlist、player、me、search） |
| src/lib/ | 工具与封装（apiClient、cn、format 等） |
| src/store/ | zustand stores |
| src/mock/ | mock 数据源与生成器（可与 api 共用） |
| styles/ | 全局样式（如有） |

## 7. 质量与交付标准
- `npm run dev` 本地可启动
- `npm run build` 通过且无 TS 报错
- 关键页面具备：加载态、空态、错误态
- 移动端与桌面端不出现布局错乱与遮挡（底部固定区域安全间距）
- 路由跳转、弹窗、切换、列表渲染、表单输入等交互完整可用

