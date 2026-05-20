"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { ArrowLeftIcon, PlayIcon } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import type { Song } from "@/lib/types"
import { useApi } from "@/hooks/use-api"
import { usePlayerStore } from "@/store/player-store"

type LibraryData = {
  title: string
  songs: Song[]
}

function LibrarySkeleton() {
  return (
    <div className="px-5 pt-4">
      <div className="flex items-center gap-2">
        <Skeleton className="h-9 w-9 rounded-full" />
        <Skeleton className="h-7 w-24 rounded-xl" />
      </div>
      <div className="mt-6 space-y-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  )
}

export function LibraryPage({ type }: { type: string }) {
  const router = useRouter()
  const { data, error, isLoading } = useApi<LibraryData>(`/api/library?type=${type}`)
  const playSong = usePlayerStore((s) => s.playSong)

  if (isLoading) return <LibrarySkeleton />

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
      <div className="flex items-center gap-2 px-5 pt-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="grid h-9 w-9 place-items-center rounded-full text-zinc-700"
          aria-label="返回"
        >
          <ArrowLeftIcon className="size-5" />
        </button>
        <div className="text-base font-semibold text-zinc-900">{data.title}</div>
      </div>

      <div className="mt-5 px-5 pb-12">
        {data.songs.length ? (
          <div className="divide-y divide-black/5 rounded-3xl bg-white px-4 shadow-[0_18px_60px_-44px_rgba(0,0,0,0.55)]">
            {data.songs.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  playSong(s, data.songs)
                  router.push("/player")
                }}
                className="flex w-full items-center gap-3 py-3 text-left"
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
                  <div className="truncate text-xs text-zinc-500">{s.artist}</div>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full text-zinc-500">
                  <PlayIcon className="size-4" />
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white p-10 text-center text-sm text-zinc-500">
            暂无数据
          </div>
        )}
      </div>
    </div>
  )
}

