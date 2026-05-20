"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import {
  ChevronRightIcon,
  DownloadIcon,
  HeartIcon,
  LogOutIcon,
  MusicIcon,
  SettingsIcon,
  ShieldIcon,
  SlidersHorizontalIcon,
  UserRoundIcon,
} from "lucide-react"
import { toast } from "sonner"
import { Skeleton } from "@/components/ui/skeleton"
import type { MeData } from "@/lib/types"
import { useApi } from "@/hooks/use-api"

function MeSkeleton() {
  return (
    <div className="px-5 pt-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-28 rounded-xl" />
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
      <div className="mt-8 flex flex-col items-center">
        <Skeleton className="h-20 w-20 rounded-full" />
        <Skeleton className="mt-4 h-6 w-20 rounded-xl" />
        <Skeleton className="mt-2 h-4 w-40 rounded-xl" />
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-14 rounded-2xl" />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-3xl" />
        ))}
      </div>
      <div className="mt-6 space-y-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-14 rounded-2xl" />
        ))}
      </div>
    </div>
  )
}

export function MePage() {
  const router = useRouter()
  const { data, error, isLoading } = useApi<MeData>("/api/me")

  if (isLoading) return <MeSkeleton />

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
        <div className="text-lg font-semibold text-zinc-900">个人中心</div>
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-full text-zinc-700"
          aria-label="设置"
        >
          <SettingsIcon className="size-5" />
        </button>
      </div>

      <div className="mt-8 flex flex-col items-center px-5">
        <div className="relative">
          <div className="relative h-20 w-20 overflow-hidden rounded-full bg-zinc-100">
            <Image
              src={data.avatarUrl}
              alt={data.name}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <span className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
        </div>
        <div className="mt-4 text-lg font-semibold text-zinc-900">
          {data.name}
        </div>
        <div className="mt-2 text-sm text-zinc-500">{data.tagline}</div>

        <div className="mt-5 grid w-full grid-cols-3 rounded-2xl bg-white shadow-[0_14px_50px_-38px_rgba(0,0,0,0.55)]">
          <div className="py-3 text-center">
            <div className="text-sm font-semibold text-zinc-900">
              {data.followingCount}
            </div>
            <div className="mt-1 text-xs text-zinc-500">关注</div>
          </div>
          <div className="py-3 text-center">
            <div className="text-sm font-semibold text-zinc-900">
              {data.followerCountText}
            </div>
            <div className="mt-1 text-xs text-zinc-500">粉丝</div>
          </div>
          <div className="py-3 text-center">
            <div className="text-sm font-semibold text-zinc-900">
              {data.levelText}
            </div>
            <div className="mt-1 text-xs text-zinc-500">等级</div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 px-5">
        <button
          type="button"
          onClick={() => router.push("/library/history")}
          className="rounded-3xl bg-white p-4 text-left shadow-[0_18px_60px_-44px_rgba(0,0,0,0.55)]"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[color-mix(in_oklab,var(--tab-active),white_88%)] text-[var(--tab-active)]">
            <MusicIcon className="size-5" />
          </span>
          <div className="mt-3 text-sm font-semibold text-zinc-900">
            播放历史
          </div>
          <div className="mt-1 text-xs text-zinc-500">
            最近听过{data.recentPlayedCount}首
          </div>
        </button>

        <button
          type="button"
          onClick={() => router.push("/library/liked")}
          className="rounded-3xl bg-white p-4 text-left shadow-[0_18px_60px_-44px_rgba(0,0,0,0.55)]"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-rose-50 text-rose-500">
            <HeartIcon className="size-5" />
          </span>
          <div className="mt-3 text-sm font-semibold text-zinc-900">已收藏</div>
          <div className="mt-1 text-xs text-zinc-500">{data.likedPlaylistCount}个歌单</div>
        </button>

        <button
          type="button"
          onClick={() => router.push("/library/downloads")}
          className="rounded-3xl bg-white p-4 text-left shadow-[0_18px_60px_-44px_rgba(0,0,0,0.55)]"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-50 text-emerald-500">
            <DownloadIcon className="size-5" />
          </span>
          <div className="mt-3 text-sm font-semibold text-zinc-900">下载管理</div>
          <div className="mt-1 text-xs text-zinc-500">{data.downloadsCount}首歌曲</div>
        </button>

        <button
          type="button"
          onClick={() => router.push("/library/local")}
          className="rounded-3xl bg-white p-4 text-left shadow-[0_18px_60px_-44px_rgba(0,0,0,0.55)]"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-50 text-amber-500">
            <UserRoundIcon className="size-5" />
          </span>
          <div className="mt-3 text-sm font-semibold text-zinc-900">本地文件</div>
          <div className="mt-1 text-xs text-zinc-500">导入{data.localCount}首</div>
        </button>
      </div>

      <div className="mt-7 space-y-2 px-5 pb-12">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-4 text-left"
        >
          <span className="text-zinc-500">
            <SlidersHorizontalIcon className="size-5" />
          </span>
          <span className="flex-1 text-sm text-zinc-800">音质设置</span>
          <span className="text-xs text-zinc-400">无损超清</span>
          <ChevronRightIcon className="size-5 text-zinc-300" />
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-4 text-left"
        >
          <span className="text-zinc-500">
            <MusicIcon className="size-5" />
          </span>
          <span className="flex-1 text-sm text-zinc-800">播放偏好</span>
          <span className="text-xs text-zinc-400">智能推荐</span>
          <ChevronRightIcon className="size-5 text-zinc-300" />
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-4 text-left"
        >
          <span className="text-zinc-500">
            <ShieldIcon className="size-5" />
          </span>
          <span className="flex-1 text-sm text-zinc-800">账号与安全</span>
          <ChevronRightIcon className="size-5 text-zinc-300" />
        </button>
        <button
          type="button"
          onClick={() => toast.success("已退出登录（mock）")}
          className="flex w-full items-center gap-3 rounded-2xl bg-white px-4 py-4 text-left"
        >
          <span className="text-zinc-500">
            <LogOutIcon className="size-5" />
          </span>
          <span className="flex-1 text-sm text-zinc-800">退出登录</span>
          <ChevronRightIcon className="size-5 text-zinc-300" />
        </button>

        <div className="pt-5 text-center text-xs text-zinc-400">
          {data.versionText}
        </div>
      </div>
    </div>
  )
}

