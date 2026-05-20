"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  ArrowLeftIcon,
  DownloadIcon,
  HeartIcon,
  ListMusicIcon,
  Mic2Icon,
  MoreHorizontalIcon,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  ShuffleIcon,
  SkipBackIcon,
  SkipForwardIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { formatTime } from "@/lib/format"
import { cn } from "@/lib/utils"
import { usePlayerTick } from "@/hooks/use-player-tick"
import { usePlayerStore } from "@/store/player-store"

export function PlayerPage() {
  const router = useRouter()
  const song = usePlayerStore((s) => s.currentSong)
  const isPlaying = usePlayerStore((s) => s.isPlaying)
  const positionSec = usePlayerStore((s) => s.positionSec)
  const durationSec = usePlayerStore((s) => s.durationSec)
  const togglePlay = usePlayerStore((s) => s.togglePlay)
  const seek = usePlayerStore((s) => s.seek)
  const next = usePlayerStore((s) => s.next)
  const prev = usePlayerStore((s) => s.prev)
  const playMode = usePlayerStore((s) => s.playMode)
  const setPlayMode = usePlayerStore((s) => s.setPlayMode)
  const likedSongIds = usePlayerStore((s) => s.likedSongIds)
  const toggleLikeSong = usePlayerStore((s) => s.toggleLikeSong)

  usePlayerTick()

  const isLiked = song ? Boolean(likedSongIds[song.id]) : false

  if (!song) {
    return (
      <div className="px-5 pt-10">
        <div className="rounded-3xl border border-black/5 bg-white p-8 text-center">
          <div className="text-base font-semibold text-zinc-900">暂无正在播放</div>
          <div className="mt-2 text-sm text-zinc-500">
            去推荐页选择一首歌开始播放
          </div>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[var(--tab-active)] px-6 text-sm font-semibold text-white"
          >
            去推荐
          </button>
        </div>
      </div>
    )
  }

  const toggleShuffle = () =>
    setPlayMode(playMode === "shuffle" ? "list" : "shuffle")
  const toggleLoop = () =>
    setPlayMode(playMode === "loop" ? "list" : "loop")

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex items-center justify-between px-5 pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="grid h-9 w-9 place-items-center rounded-full text-zinc-700"
            aria-label="返回"
          >
            <ArrowLeftIcon className="size-5" />
          </button>
          <div className="text-base font-semibold text-zinc-900">正在播放</div>
        </div>
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-full text-zinc-700"
          aria-label="更多"
        >
          <MoreHorizontalIcon className="size-5" />
        </button>
      </div>

      <div className="mt-6 px-5">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-zinc-100 shadow-[0_30px_90px_-70px_rgba(0,0,0,0.8)]">
          <Image
            src={song.coverUrl}
            alt={song.title}
            fill
            sizes="430px"
            className="object-cover"
            priority
          />
        </div>

        <div className="mt-6 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="truncate text-xl font-semibold text-zinc-900">
              {song.title}
            </div>
            <div className="mt-2 truncate text-sm text-zinc-500">
              {song.artist}
            </div>
          </div>
          <button
            type="button"
            onClick={() => toggleLikeSong(song.id)}
            className={cn(
              "grid h-11 w-11 place-items-center rounded-full transition",
              isLiked ? "text-rose-500" : "text-zinc-400",
            )}
            aria-label="收藏"
          >
            <HeartIcon className={cn("size-6", isLiked && "fill-current")} />
          </button>
        </div>

        <div className="mt-5 rounded-3xl bg-white p-5 text-center shadow-[0_18px_60px_-44px_rgba(0,0,0,0.55)]">
          <div className="text-sm font-semibold text-[var(--tab-active)]">
            我们是航行在无尽长夜里的孤舟
          </div>
          <div className="mt-2 text-sm text-zinc-400">寻找着那通往未来的微光</div>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-3 text-center text-xs text-zinc-500">
          <button type="button" className="flex flex-col items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-zinc-700 shadow-[0_10px_30px_-26px_rgba(0,0,0,0.45)]">
              <DownloadIcon className="size-5" />
            </span>
            下载
          </button>
          <button type="button" className="flex flex-col items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-zinc-700 shadow-[0_10px_30px_-26px_rgba(0,0,0,0.45)]">
              <Badge className="rounded-full bg-[color-mix(in_oklab,var(--tab-active),white_70%)] px-2 text-[11px] font-semibold text-[var(--tab-active)] shadow-none">
                Hi-Res
              </Badge>
            </span>
            音质
          </button>
          <button type="button" className="flex flex-col items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-zinc-700 shadow-[0_10px_30px_-26px_rgba(0,0,0,0.45)]">
              <Mic2Icon className="size-5" />
            </span>
            伴奏
          </button>
          <button type="button" className="flex flex-col items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-zinc-700 shadow-[0_10px_30px_-26px_rgba(0,0,0,0.45)]">
              <ListMusicIcon className="size-5" />
            </span>
            队列
          </button>
        </div>

        <div className="mt-6">
          <Slider
            value={[durationSec ? (positionSec / durationSec) * 100 : 0]}
            onValueChange={(v) => {
              const pct = Array.isArray(v) ? (v[0] ?? 0) : v ?? 0
              seek((pct / 100) * durationSec)
            }}
          />
          <div className="mt-2 flex items-center justify-between text-xs text-zinc-400">
            <div>{formatTime(positionSec)}</div>
            <div>{formatTime(durationSec)}</div>
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between px-2 pb-10">
          <button
            type="button"
            onClick={toggleShuffle}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full text-zinc-500",
              playMode === "shuffle" && "text-[var(--tab-active)]",
            )}
            aria-label="随机"
          >
            <ShuffleIcon className="size-5" />
          </button>
          <button
            type="button"
            onClick={prev}
            className="grid h-12 w-12 place-items-center rounded-full text-zinc-700"
            aria-label="上一首"
          >
            <SkipBackIcon className="size-6" />
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="grid h-16 w-16 place-items-center rounded-full bg-[var(--tab-active)] text-white shadow-[0_20px_50px_-26px_rgba(80,80,255,0.8)]"
            aria-label={isPlaying ? "暂停" : "播放"}
          >
            {isPlaying ? <PauseIcon className="size-7" /> : <PlayIcon className="ml-1 size-7" />}
          </button>
          <button
            type="button"
            onClick={next}
            className="grid h-12 w-12 place-items-center rounded-full text-zinc-700"
            aria-label="下一首"
          >
            <SkipForwardIcon className="size-6" />
          </button>
          <button
            type="button"
            onClick={toggleLoop}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full text-zinc-500",
              playMode === "loop" && "text-[var(--tab-active)]",
            )}
            aria-label="循环"
          >
            <RepeatIcon className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
