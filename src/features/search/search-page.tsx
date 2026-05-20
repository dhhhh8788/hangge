"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { SearchIcon, XIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { apiGet } from "@/lib/api-client"
import type { ApiResponse, Playlist, Song } from "@/lib/types"
import { usePlayerStore } from "@/store/player-store"

type SearchData = {
  songs: Song[]
  playlists: Array<Pick<Playlist, "id" | "title" | "coverUrl">>
}

const hotWords = ["周杰伦", "夜航星", "钢琴", "电子", "告白气球", "向云端"]

function ResultSkeleton() {
  return (
    <div className="space-y-3 px-5 pt-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="h-14 w-full rounded-2xl" />
      ))}
    </div>
  )
}

export function SearchPage() {
  const router = useRouter()
  const [q, setQ] = useState("")
  const [res, setRes] = useState<ApiResponse<SearchData> | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const playSong = usePlayerStore((s) => s.playSong)

  const trimmed = useMemo(() => q.trim(), [q])

  useEffect(() => {
    if (!trimmed) {
      setRes(null)
      return
    }

    let isCancelled = false
    setIsLoading(true)

    const id = window.setTimeout(() => {
      apiGet<SearchData>(`/api/search?q=${encodeURIComponent(trimmed)}`)
        .then((data) => {
          if (isCancelled) return
          setRes(data)
        })
        .catch((err: unknown) => {
          if (isCancelled) return
          setRes({
            data: null,
            error: {
              code: "UNKNOWN",
              message: err instanceof Error ? err.message : "未知错误",
            },
          })
        })
        .finally(() => {
          if (isCancelled) return
          setIsLoading(false)
        })
    }, 260)

    return () => {
      isCancelled = true
      window.clearTimeout(id)
    }
  }, [trimmed])

  const data = res?.data

  return (
    <div className="animate-in fade-in duration-300">
      <div className="px-5 pt-4">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜索歌曲、歌单"
            className="h-11 rounded-full bg-white pl-10 pr-10 text-sm"
          />
          {q ? (
            <button
              type="button"
              onClick={() => setQ("")}
              className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-zinc-100 text-zinc-500"
              aria-label="清空"
            >
              <XIcon className="size-4" />
            </button>
          ) : null}
        </div>
      </div>

      {!trimmed ? (
        <div className="px-5 pt-6">
          <div className="text-sm font-semibold text-zinc-900">热搜</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {hotWords.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setQ(w)}
                className="rounded-full bg-white px-4 py-2 text-sm text-zinc-700 shadow-[0_10px_30px_-26px_rgba(0,0,0,0.45)]"
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      ) : isLoading ? (
        <ResultSkeleton />
      ) : res?.error ? (
        <div className="px-5 pt-6">
          <div className="rounded-2xl border border-black/5 bg-white p-5 text-sm text-zinc-600">
            搜索失败：{res.error.message}
          </div>
        </div>
      ) : data && !data.songs.length && !data.playlists.length ? (
        <div className="px-5 pt-6">
          <div className="rounded-2xl border border-black/5 bg-white p-6 text-center text-sm text-zinc-500">
            没有找到相关内容
          </div>
        </div>
      ) : data ? (
        <div className="space-y-6 pb-10">
          {data.songs.length ? (
            <div className="px-5 pt-5">
              <div className="text-sm font-semibold text-zinc-900">歌曲</div>
              <div className="mt-3 space-y-2">
                {data.songs.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      playSong(s, data.songs)
                      router.push("/player")
                    }}
                    className="flex w-full items-center gap-3 rounded-2xl bg-white px-3 py-2 text-left shadow-[0_12px_40px_-32px_rgba(0,0,0,0.55)]"
                  >
                    <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-zinc-100">
                      <Image
                        src={s.coverUrl}
                        alt={s.title}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-zinc-900">
                        {s.title}
                      </div>
                      <div className="truncate text-xs text-zinc-500">
                        {s.artist}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {data.playlists.length ? (
            <div className="px-5">
              <div className="text-sm font-semibold text-zinc-900">歌单</div>
              <div className="mt-3 space-y-2">
                {data.playlists.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => router.push(`/playlist/${p.id}`)}
                    className="flex w-full items-center gap-3 rounded-2xl bg-white px-3 py-2 text-left shadow-[0_12px_40px_-32px_rgba(0,0,0,0.55)]"
                  >
                    <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-zinc-100">
                      <Image
                        src={p.coverUrl}
                        alt={p.title}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-zinc-900">
                        {p.title}
                      </div>
                      <div className="truncate text-xs text-zinc-500">
                        歌单
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

