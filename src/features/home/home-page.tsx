"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronRightIcon, PlayIcon, SearchIcon, ZapIcon } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { formatPlayCount } from "@/lib/format"
import type { HomeData } from "@/lib/types"
import { useApi } from "@/hooks/use-api"
import { t2i } from "@/mock/images"
import { usePlayerStore } from "@/store/player-store"

function SectionTitle({
  title,
  actionText,
  actionHref,
}: {
  title: string
  actionText?: string
  actionHref?: string
}) {
  return (
    <div className="flex items-center justify-between px-5">
      <div className="text-base font-semibold text-zinc-900">{title}</div>
      {actionText && actionHref ? (
        <Link
          href={actionHref}
          className="flex items-center gap-1 text-sm text-zinc-400"
        >
          {actionText}
          <ChevronRightIcon className="size-4" />
        </Link>
      ) : null}
    </div>
  )
}

function HomeSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex items-center justify-between px-5 pt-4">
        <Skeleton className="h-8 w-28 rounded-xl" />
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
      <div className="mt-6 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between px-5">
            <Skeleton className="h-5 w-24 rounded-lg" />
            <Skeleton className="h-5 w-16 rounded-lg" />
          </div>
          <div className="flex gap-4 overflow-hidden px-5">
            <Skeleton className="h-24 w-[260px] shrink-0 rounded-2xl" />
            <Skeleton className="h-24 w-[260px] shrink-0 rounded-2xl" />
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between px-5">
            <Skeleton className="h-5 w-24 rounded-lg" />
            <Skeleton className="h-5 w-16 rounded-lg" />
          </div>
          <div className="flex gap-4 overflow-hidden px-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-16 shrink-0 rounded-2xl" />
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between px-5">
            <Skeleton className="h-5 w-24 rounded-lg" />
            <Skeleton className="h-5 w-16 rounded-lg" />
          </div>
          <div className="grid grid-cols-2 gap-4 px-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function HomePage() {
  const router = useRouter()
  const { data, error, isLoading } = useApi<HomeData>("/api/home")
  const playSong = usePlayerStore((s) => s.playSong)

  if (isLoading) return <HomeSkeleton />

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
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-black/90 text-white">
            <ZapIcon className="size-4" />
          </span>
        </div>
        <button
          type="button"
          onClick={() => router.push("/search")}
          className="grid h-9 w-9 place-items-center rounded-full text-zinc-600"
          aria-label="搜索"
        >
          <SearchIcon className="size-5" />
        </button>
      </div>

      <div className="mt-6 space-y-8 pb-10">
        <div className="space-y-3">
          <SectionTitle title="今日推荐歌单" actionText="查看更多" actionHref="/charts" />
          <div className="flex gap-4 overflow-x-auto px-5 pb-2 [-webkit-overflow-scrolling:touch]">
            {data.todayPlaylists.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => router.push(`/playlist/${p.id}`)}
                className="relative h-24 w-[270px] shrink-0 overflow-hidden rounded-2xl bg-white shadow-[0_12px_40px_-26px_rgba(0,0,0,0.5)]"
              >
                <Image
                  src={p.coverUrl}
                  alt={p.title}
                  fill
                  sizes="270px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-3">
                  <div className="min-w-0 text-left">
                    <div className="truncate text-sm font-semibold text-white">
                      {p.title}
                    </div>
                    <div className="mt-1 text-xs text-white/80">
                      {formatPlayCount(p.playCount)} 播放
                    </div>
                  </div>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white/25 text-white backdrop-blur">
                    <PlayIcon className="ml-[1px] size-5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <SectionTitle title="最近播放" actionText="查看更多" actionHref="/library/history" />
          <div className="flex gap-4 overflow-x-auto px-5 pb-2 [-webkit-overflow-scrolling:touch]">
            {data.recentSongs.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  playSong(s, data.recentSongs)
                  router.push("/player")
                }}
                className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white"
              >
                <Image
                  src={s.coverUrl}
                  alt={s.title}
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <SectionTitle title="猜你喜欢" actionText="换一换" actionHref="/search" />
          <div className="grid grid-cols-2 gap-4 px-5">
            {data.guessPlaylists.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => router.push(`/playlist/${p.id}`)}
                className="group rounded-2xl bg-white p-2 shadow-[0_16px_50px_-38px_rgba(0,0,0,0.55)] transition hover:-translate-y-0.5"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-100">
                  <Image
                    src={p.coverUrl}
                    alt={p.title}
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 text-left">
                  <div className="line-clamp-1 text-sm font-semibold text-zinc-900">
                    {p.title}
                  </div>
                  <div className="mt-1 line-clamp-1 text-xs text-zinc-500">
                    {p.subtitle}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => router.push("/me")}
          className="mx-5 flex items-center gap-4 rounded-2xl bg-[color-mix(in_oklab,var(--tab-active),white_88%)] px-4 py-3 text-left"
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white/80">
            <Image
              src={t2i(
                "profile avatar, soft portrait, minimal, no text",
                "square",
              )}
              alt="头像"
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-zinc-900">
              Hi，音乐家
            </div>
            <div className="mt-1 text-xs text-zinc-600">
              你已经收获了 128 首心动歌单
            </div>
          </div>
          <ChevronRightIcon className="size-5 text-zinc-500" />
        </button>
      </div>
    </div>
  )
}
