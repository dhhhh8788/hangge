export type ImageSize =
  | "square_hd"
  | "square"
  | "portrait_4_3"
  | "portrait_16_9"
  | "landscape_4_3"
  | "landscape_16_9"

export type SongTag = "SQ" | "VIP"

export type Song = {
  id: string
  title: string
  artist: string
  durationSec: number
  coverUrl: string
  tags?: SongTag[]
}

export type Playlist = {
  id: string
  title: string
  subtitle?: string
  description?: string
  coverUrl: string
  playCount: number
  authorName?: string
  authorAvatarUrl?: string
  songs: Song[]
}

export type ChartTab = "all" | "area" | "genre" | "global"

export type Chart = {
  id: string
  title: string
  badge?: string
  updatedText?: string
  coverUrl: string
  topSongs: Array<{ title: string; artist: string }>
}

export type HomeData = {
  todayPlaylists: Array<Pick<Playlist, "id" | "title" | "coverUrl" | "playCount">>
  recentSongs: Song[]
  guessPlaylists: Array<Pick<Playlist, "id" | "title" | "subtitle" | "coverUrl">>
}

export type MeData = {
  name: string
  tagline: string
  avatarUrl: string
  followingCount: number
  followerCountText: string
  levelText: string
  likedPlaylistCount: number
  recentPlayedCount: number
  downloadsCount: number
  localCount: number
  versionText: string
}

export type ApiError = {
  code: string
  message: string
}

export type ApiResponse<T> = {
  data: T | null
  error: ApiError | null
}

