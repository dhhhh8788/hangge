import type { Chart, ChartTab, HomeData, MeData, Playlist, Song } from "@/lib/types"
import { t2i } from "@/mock/images"

const songs: Song[] = [
  {
    id: "s-night-voyage",
    title: "夜航星",
    artist: "周深",
    durationSec: 255,
    coverUrl: t2i(
      "album cover, cosmic swirl, deep space nebula, vivid blue and orange light trails, cinematic, high detail, square, no text",
      "square_hd",
    ),
    tags: ["SQ"],
  },
  {
    id: "s-courage",
    title: "孤勇者",
    artist: "陈奕迅",
    durationSec: 220,
    coverUrl: t2i(
      "album cover, gritty street photo collage, warm tones, dramatic lighting, square, no text",
      "square_hd",
    ),
    tags: ["SQ"],
  },
  {
    id: "s-confession",
    title: "告白气球",
    artist: "周杰伦",
    durationSec: 215,
    coverUrl: t2i(
      "album cover, pastel balloon in sky, soft bokeh, romantic, square, no text",
      "square_hd",
    ),
  },
  {
    id: "s-possible",
    title: "可能",
    artist: "程响",
    durationSec: 230,
    coverUrl: t2i(
      "album cover, minimal grayscale portrait, soft grain, square, no text",
      "square_hd",
    ),
  },
  {
    id: "s-suncloud",
    title: "向云端",
    artist: "小霞/海洋Bo",
    durationSec: 205,
    coverUrl: t2i(
      "album cover, sunrise above clouds, dreamy gradient, square, no text",
      "square_hd",
    ),
  },
  {
    id: "s-guard",
    title: "精卫",
    artist: "华晨宇",
    durationSec: 238,
    coverUrl: t2i(
      "album cover, modern ink painting bird silhouette, black and indigo, square, no text",
      "square_hd",
    ),
  },
  {
    id: "s-ume",
    title: "乌梅子酱",
    artist: "李荣浩",
    durationSec: 243,
    coverUrl: t2i(
      "album cover, cozy cafe table, warm light, film photo, square, no text",
      "square_hd",
    ),
    tags: ["VIP"],
  },
  {
    id: "s-opposite-clock",
    title: "反方向的钟",
    artist: "周杰伦",
    durationSec: 240,
    coverUrl: t2i(
      "album cover, abstract clock gears, teal and magenta highlights, square, no text",
      "square_hd",
    ),
  },
  {
    id: "s-pet",
    title: "宠",
    artist: "张碧晨",
    durationSec: 212,
    coverUrl: t2i(
      "album cover, soft watercolor cat, gentle pastel, square, no text",
      "square_hd",
    ),
  },
  {
    id: "s-miss-you",
    title: "还是会想你",
    artist: "林俊杰",
    durationSec: 228,
    coverUrl: t2i(
      "album cover, night city rain reflection, neon, cinematic, square, no text",
      "square_hd",
    ),
  },
]

const playlistNight: Playlist = {
  id: "p-night",
  title: "周杰伦经典回顾：每一个音符都是青春",
  subtitle: "音乐推荐手Jayson<",
  description:
    "“资深华语流行乐迷，收藏了周董出道以来所有经典。”",
  coverUrl: t2i(
    "playlist cover, glossy abstract liquid swirl, vibrant cyan purple gradient, high detail, square, no text",
    "square_hd",
  ),
  playCount: 2584000,
  authorName: "音乐推荐手Jayson<",
  authorAvatarUrl: t2i(
    "profile avatar, monochrome portrait silhouette, minimal, circle friendly, no text",
    "square",
  ),
  songs: [
    { ...songs[0], tags: ["SQ", "VIP"] },
    { ...songs[2], tags: ["SQ"] },
    { ...songs[7], tags: ["SQ"] },
    { ...songs[3], tags: ["VIP"] },
    { ...songs[1] },
    { ...songs[4], tags: ["SQ"] },
    { ...songs[6], tags: ["VIP"] },
  ],
}

const playlists: Playlist[] = [
  playlistNight,
  {
    id: "p-piano",
    title: "纯净钢琴曲集",
    subtitle: "每一个音符都是呼吸",
    description: "适合学习、阅读与专注的钢琴器乐精选。",
    coverUrl: t2i(
      "playlist cover, white silk fabric close-up, soft light, minimal, square, no text",
      "square_hd",
    ),
    playCount: 890000,
    songs: [songs[0], songs[4], songs[8], songs[2]],
  },
  {
    id: "p-electronic",
    title: "电子迷幻之旅",
    subtitle: "让节奏主宰你的听觉",
    description: "脉冲合成器与律动鼓点，夜色专属。",
    coverUrl: t2i(
      "playlist cover, long exposure neon light trails, abstract, dark background, square, no text",
      "square_hd",
    ),
    playCount: 650000,
    songs: [songs[5], songs[7], songs[1], songs[9]],
  },
  {
    id: "p-instruments",
    title: "氛围感器乐摇滚",
    subtitle: "根据你的播放口味推荐",
    description: "吉他与鼓点的空间感，适合通勤。",
    coverUrl: t2i(
      "playlist cover, abstract brush strokes, teal orange, texture, square, no text",
      "square_hd",
    ),
    playCount: 720000,
    songs: [songs[6], songs[4], songs[8], songs[5]],
  },
]

const chartsByTab: Record<ChartTab, Chart[]> = {
  all: [
    {
      id: "c-hot",
      title: "热歌榜",
      badge: "最火热",
      updatedText: "榜单刚刚更新",
      coverUrl: t2i(
        "music chart cover, photo of vinyl records on desk, warm light, square, no text",
        "square_hd",
      ),
      topSongs: [
        { title: "孤勇者", artist: "陈奕迅" },
        { title: "告白气球", artist: "周杰伦" },
        { title: "可能", artist: "程响" },
      ],
    },
    {
      id: "c-rise",
      title: "飙升榜",
      badge: "新趋势",
      updatedText: "榜单已更新",
      coverUrl: t2i(
        "music chart cover, blurred smartphone notes photo, cinematic, square, no text",
        "square_hd",
      ),
      topSongs: [
        { title: "向云端", artist: "小霞/海洋Bo" },
        { title: "精卫", artist: "华晨宇" },
        { title: "乌梅子酱", artist: "李荣浩" },
      ],
    },
    {
      id: "c-new",
      title: "新歌榜",
      updatedText: "每周四更新",
      coverUrl: t2i(
        "music chart cover, photo collage on wall, warm tones, square, no text",
        "square_hd",
      ),
      topSongs: [
        { title: "反方向的钟", artist: "周杰伦" },
        { title: "宠", artist: "张碧晨" },
        { title: "还是会想你", artist: "林俊杰" },
      ],
    },
    {
      id: "c-original",
      title: "原创榜",
      updatedText: "每日更新",
      coverUrl: t2i(
        "music chart cover, black and white photo of music sheet and hand, grainy, square, no text",
        "square_hd",
      ),
      topSongs: [
        { title: "某种期待", artist: "原创音乐人A" },
        { title: "夏日晚风", artist: "原创音乐人B" },
        { title: "夜航星", artist: "原创音乐人C" },
      ],
    },
  ],
  area: [],
  genre: [],
  global: [],
}

const homeData: HomeData = {
  todayPlaylists: playlists.slice(0, 2).map((p) => ({
    id: p.id,
    title: p.title,
    coverUrl: p.coverUrl,
    playCount: p.playCount,
  })),
  recentSongs: [songs[0], songs[2], songs[1], songs[3], songs[4]],
  guessPlaylists: playlists.slice(1).map((p) => ({
    id: p.id,
    title: p.title,
    subtitle: p.subtitle,
    coverUrl: p.coverUrl,
  })),
}

const meData: MeData = {
  name: "林悦",
  tagline: "音乐是灵魂的避风港",
  avatarUrl: t2i(
    "profile avatar, grayscale portrait, soft blur, minimal, no text",
    "square",
  ),
  followingCount: 128,
  followerCountText: "1.2k",
  levelText: "Lv.8",
  likedPlaylistCount: 45,
  recentPlayedCount: 300,
  downloadsCount: 125,
  localCount: 32,
  versionText: "Version 2.4.0 (Stable)",
}

export function getHomeData() {
  return homeData
}

export function getCharts(tab: ChartTab) {
  const items = chartsByTab[tab]
  if (items.length > 0) return items
  return chartsByTab.all
}

export function getPlaylistById(id: string) {
  return playlists.find((p) => p.id === id) ?? playlistNight
}

export function searchAll(q: string) {
  const keyword = q.trim().toLowerCase()
  if (!keyword) {
    return { songs: [], playlists: [] as Array<Pick<Playlist, "id" | "title" | "coverUrl">> }
  }

  const matchedSongs = songs.filter(
    (s) =>
      s.title.toLowerCase().includes(keyword) ||
      s.artist.toLowerCase().includes(keyword),
  )
  const matchedPlaylists = playlists
    .filter((p) => p.title.toLowerCase().includes(keyword))
    .map((p) => ({ id: p.id, title: p.title, coverUrl: p.coverUrl }))

  return { songs: matchedSongs, playlists: matchedPlaylists }
}

export function getMeData() {
  return meData
}

export function getLibrary(type: "history" | "liked" | "downloads" | "local") {
  if (type === "history") return { title: "播放历史", songs: [songs[0], songs[2], songs[4]] }
  if (type === "liked") return { title: "已收藏", songs: [songs[1], songs[6], songs[9]] }
  if (type === "downloads") return { title: "下载管理", songs: [songs[0], songs[8]] }
  return { title: "本地文件", songs: [songs[5], songs[3]] }
}

