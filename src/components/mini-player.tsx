"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { ClockIcon, PauseIcon, PlayIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { usePlayerStore } from "@/store/player-store"

export function MiniPlayer() {
  const router = useRouter()
  const song = usePlayerStore((s) => s.currentSong)
  const isPlaying = usePlayerStore((s) => s.isPlaying)
  const togglePlay = usePlayerStore((s) => s.togglePlay)

  if (!song) return null

  return (
    <div className="absolute inset-x-0 bottom-[calc(74px+env(safe-area-inset-bottom))] px-4">
      <button
        type="button"
        onClick={() => router.push("/player")}
        className={cn(
          "flex w-full items-center gap-3 rounded-2xl border border-black/5 bg-white/95 px-3 py-2 shadow-[0_14px_40px_-24px_rgba(0,0,0,0.45)] backdrop-blur transition",
          "active:scale-[0.995]",
        )}
      >
        <div className="relative h-11 w-11 overflow-hidden rounded-xl bg-zinc-100">
          <Image
            src={song.coverUrl}
            alt={song.title}
            fill
            sizes="44px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0 flex-1 text-left">
          <div className="truncate text-sm font-semibold text-zinc-900">
            {song.title}
          </div>
          <div className="truncate text-xs text-zinc-500">{song.artist}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              togglePlay()
            }}
            className="grid h-10 w-10 place-items-center rounded-full bg-[color-mix(in_oklab,var(--tab-active),white_80%)] text-[var(--tab-active)]"
            aria-label={isPlaying ? "暂停" : "播放"}
          >
            {isPlaying ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
          </button>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-zinc-100 text-zinc-500">
            <ClockIcon className="size-4" />
          </span>
        </div>
      </button>
    </div>
  )
}

