"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  ArrowLeftIcon,
  DownloadIcon,
  HeartIcon,
  ListMusicIcon,
  MessageCircleIcon,
  MoreHorizontalIcon,
  PlayIcon,
  PlusIcon,
  Share2Icon,
  ShuffleIcon,
} from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import type { Playlist, Song } from "@/lib/types"
import { useApi } from "@/hooks/use-api"
import { usePlayerStore } from "@/store/player-store"

function PlaylistSkeleton() {
  return (
    <div className="px-5 pt-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-28 rounded-xl" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>
      <Skeleton className="mt-6 h-36 w-full rounded-3xl" />
      <Skeleton className="mt-4 h-16 w-full rounded-3xl" />
      <div className="mt-4 space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  )
}

function SongRow({
  song,
  index,
  onPlay,
}: {
  song: Song
  index: number
  onPlay: () => void
}) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="w-5 text-center text-sm text-zinc-400">{index + 1}</div>
      <button type="button" onClick={onPlay} className="min-w-0 flex-1 text-left">
        <div className="flex items-center gap-2">
          <div className="truncate text-sm font-semibold text-zinc-900">
            {song.title}
          </div>
          {song.tags?.includes("VIP") ? (
            <Badge
              variant="secondary"
              className="h-5 rounded-full bg-rose-50 px-2 text-[11px] font-semibold text-rose-500"
            >
              VIP
            </Badge>
          ) : null}
        </div>
        <div className="mt-1 flex items-center gap-2">
          {song.tags?.includes("SQ") ? (
            <Badge className="h-5 rounded-md bg-emerald-50 px-1.5 text-[10px] font-semibold text-emerald-600 shadow-none">
              SQ
            </Badge>
          ) : null}
          <div className="truncate text-xs text-zinc-500">{song.artist}</div>
        </div>
      </button>

      <button
        type="button"
        onClick={onPlay}
        className="grid h-9 w-9 place-items-center rounded-full text-zinc-500"
        aria-label="播放"
      >
        <PlayIcon className="size-4" />
      </button>

      <DropdownMenu>
        <DropdownMenuTrigger
          className="grid h-9 w-9 place-items-center rounded-full text-zinc-500"
          aria-label="更多"
        >
          <MoreHorizontalIcon className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem onClick={() => toast.success("已加入队列（mock）")}>
            加入队列
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => toast.success("已收藏（mock）")}>
            收藏
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => toast.success("已下载（mock）")}>
            下载
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export function PlaylistPage({ id }: { id: string }) {
  const router = useRouter()
  const { data, error, isLoading } = useApi<Playlist>(`/api/playlists/${id}`)
  const playSong = usePlayerStore((s) => s.playSong)
  const setQueue = usePlayerStore((s) => s.setQueue)

  if (isLoading) return <PlaylistSkeleton />

  if (error || !data) {
    return (
      <div className="px-5 pt-10">
        <div className="rounded-2xl border border-black/5 bg-white p-5 text-sm text-zinc-600">
          数据加载失败：{error?.message ?? "未知错误"}
        </div>
      </div>
    )
  }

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
          <div className="text-base font-semibold text-zinc-900">歌单</div>
        </div>
        <div className="flex items-center gap-2 text-zinc-700">
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full"
            aria-label="分享"
          >
            <Share2Icon className="size-5" />
          </button>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full"
            aria-label="更多"
          >
            <MoreHorizontalIcon className="size-5" />
          </button>
        </div>
      </div>

      <div className="mt-5 px-5">
        <div className="rounded-3xl bg-white p-4 shadow-[0_18px_60px_-44px_rgba(0,0,0,0.55)]">
          <div className="flex gap-4">
            <div className="relative h-20 w-28 overflow-hidden rounded-2xl bg-zinc-100">
              <Image
                src={data.coverUrl}
                alt={data.title}
                fill
                sizes="112px"
                className="object-cover"
              />
              <span className="absolute left-2 top-2 rounded-full bg-black/40 px-2 py-0.5 text-[11px] font-semibold text-white">
                ▶︎ {Math.round(data.playCount / 10000) / 10}万
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="line-clamp-2 text-base font-semibold text-zinc-900">
                {data.title}
              </div>
              <div className="mt-2 flex items-center gap-2">
                <div className="relative h-6 w-6 overflow-hidden rounded-full bg-zinc-100">
                  <Image
                    src={data.authorAvatarUrl ?? data.coverUrl}
                    alt={data.authorName ?? "作者"}
                    fill
                    sizes="24px"
                    className="object-cover"
                  />
                </div>
                <div className="truncate text-xs text-zinc-500">
                  {data.authorName ?? "音乐推荐"}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2 text-xs text-zinc-500">
            {data.description ? (
              <div className="line-clamp-2">{data.description}</div>
            ) : null}
            <div className="line-clamp-2">
              “资深华语流行乐迷，收藏了周董出道以来所有经典”
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => toast.success("已收藏（mock）")}
              className="flex flex-1 flex-col items-center gap-1 text-zinc-700"
            >
              <HeartIcon className="size-5" />
              <div className="text-[11px] text-zinc-500">12.8万</div>
            </button>
            <button
              type="button"
              onClick={() => toast.success("已打开评论（mock）")}
              className="flex flex-1 flex-col items-center gap-1 text-zinc-700"
            >
              <MessageCircleIcon className="size-5" />
              <div className="text-[11px] text-zinc-500">3492</div>
            </button>
            <button
              type="button"
              onClick={() => toast.success("已加入（mock）")}
              className="flex flex-1 flex-col items-center gap-1 text-zinc-700"
            >
              <PlusIcon className="size-5" />
              <div className="text-[11px] text-zinc-500">收藏到</div>
            </button>
            <button
              type="button"
              onClick={() => toast.success("已下载（mock）")}
              className="flex flex-1 flex-col items-center gap-1 text-zinc-700"
            >
              <DownloadIcon className="size-5" />
              <div className="text-[11px] text-zinc-500">下载</div>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 px-5">
        <div className="rounded-3xl bg-white px-4 py-3 shadow-[0_18px_60px_-44px_rgba(0,0,0,0.55)]">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                if (!data.songs.length) return
                setQueue(data.songs, 0)
                router.push("/player")
              }}
              className="flex items-center gap-3"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[color-mix(in_oklab,var(--tab-active),white_80%)] text-[var(--tab-active)]">
                <PlayIcon className="ml-[1px] size-5" />
              </span>
              <div className="text-sm font-semibold text-zinc-900">
                播放全部({data.songs.length})
              </div>
            </button>

            <div className="flex items-center gap-2 text-zinc-600">
              <button
                type="button"
                onClick={() => toast.success("已随机播放（mock）")}
                className="grid h-9 w-9 place-items-center rounded-full"
                aria-label="随机"
              >
                <ShuffleIcon className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => toast.success("已打开列表（mock）")}
                className="grid h-9 w-9 place-items-center rounded-full"
                aria-label="列表"
              >
                <ListMusicIcon className="size-5" />
              </button>
            </div>
          </div>

          {data.songs.length ? (
            <div className="mt-3 divide-y divide-black/5">
              {data.songs.map((s, i) => (
                <div
                  key={s.id}
                  className={cn(i === 0 && "pt-1", i === data.songs.length - 1 && "pb-1")}
                >
                  <SongRow
                    song={s}
                    index={i}
                    onPlay={() => {
                      playSong(s, data.songs)
                      router.push("/player")
                    }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-sm text-zinc-500">
              没有更多歌曲了
            </div>
          )}
        </div>
      </div>

      <div className="pt-6 text-center text-xs text-zinc-400">
        没有更多歌曲了
      </div>
      <div className="h-10" />
    </div>
  )
}
