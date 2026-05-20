"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { useMemo, useState } from "react"
import {
  ChevronRightIcon,
  MoreHorizontalIcon,
  PlayIcon,
  SearchIcon,
} from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import type { Chart, ChartTab } from "@/lib/types"
import { useApi } from "@/hooks/use-api"

const tabs: Array<{ key: ChartTab; label: string }> = [
  { key: "all", label: "全部" },
  { key: "area", label: "地区" },
  { key: "genre", label: "流派" },
  { key: "global", label: "全球" },
]

function ChartsSkeleton() {
  return (
    <div className="px-5 pt-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-28 rounded-xl" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>
      <div className="mt-4 flex gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-16 rounded-full" />
        ))}
      </div>
      <div className="mt-6 space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-28 w-full rounded-3xl" />
        ))}
      </div>
    </div>
  )
}

export function ChartsPage() {
  const router = useRouter()
  const [tab, setTab] = useState<ChartTab>("all")
  const path = useMemo(() => `/api/charts?tab=${tab}`, [tab])
  const { data, error, isLoading } = useApi<Chart[]>(path)

  if (isLoading) return <ChartsSkeleton />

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
        <div className="text-lg font-semibold tracking-tight text-zinc-900">
          排行榜
        </div>
        <div className="flex items-center gap-3 text-zinc-700">
          <button
            type="button"
            onClick={() => router.push("/search")}
            className="grid h-9 w-9 place-items-center rounded-full"
            aria-label="搜索"
          >
            <SearchIcon className="size-5" />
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

      <div className="mt-4 flex gap-3 overflow-x-auto px-5 pb-1 [-webkit-overflow-scrolling:touch]">
        {tabs.map((t) => {
          const active = t.key === tab
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={cn(
                "h-10 shrink-0 rounded-full px-4 text-sm font-medium transition",
                active
                  ? "bg-[var(--tab-active)] text-white shadow-[0_10px_24px_-16px_rgba(80,80,255,0.8)]"
                  : "bg-white text-zinc-600",
              )}
            >
              {t.label}
            </button>
          )
        })}
      </div>

      <div className="mt-5 space-y-4 px-5 pb-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-base font-semibold text-zinc-900">
            精选榜单
          </div>
          <button
            type="button"
            onClick={() => router.push("/charts")}
            className="flex items-center gap-1 text-sm text-zinc-400"
          >
            查看更多
            <ChevronRightIcon className="size-4" />
          </button>
        </div>

        {data.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => router.push("/playlist/p-night")}
            className="flex w-full gap-4 rounded-3xl bg-white p-4 shadow-[0_18px_60px_-44px_rgba(0,0,0,0.55)] transition hover:-translate-y-0.5"
          >
            <div className="relative h-20 w-28 overflow-hidden rounded-2xl bg-zinc-100">
              <Image
                src={c.coverUrl}
                alt={c.title}
                fill
                sizes="112px"
                className="object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-[color-mix(in_oklab,var(--tab-active),white_80%)] px-2 py-0.5 text-[11px] font-semibold text-[var(--tab-active)]">
                {c.badge ?? "精选"}
              </span>
              <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/25 text-white backdrop-blur">
                <PlayIcon className="ml-[2px] size-5" />
              </span>
            </div>

            <div className="min-w-0 flex-1 text-left">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-base font-semibold text-zinc-900">
                    {c.title}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">
                    {c.updatedText ?? "榜单更新"}
                  </div>
                </div>
                <ChevronRightIcon className="mt-1 size-5 shrink-0 text-zinc-300" />
              </div>

              <div className="mt-2 space-y-1">
                {c.topSongs.slice(0, 3).map((s, i) => (
                  <div key={`${c.id}-${s.title}-${i}`} className="flex gap-2">
                    <div className="w-4 text-sm font-semibold text-[var(--tab-active)]">
                      {i + 1}
                    </div>
                    <div className="min-w-0 truncate text-sm text-zinc-700">
                      {s.title}
                      <span className="text-zinc-400"> {s.artist}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

