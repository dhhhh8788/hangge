"use client"

import { useEffect } from "react"
import { usePlayerStore } from "@/store/player-store"

export function usePlayerTick() {
  const isPlaying = usePlayerStore((s) => s.isPlaying)
  const tick = usePlayerStore((s) => s.tick)

  useEffect(() => {
    if (!isPlaying) return
    const id = window.setInterval(() => tick(1), 1000)
    return () => window.clearInterval(id)
  }, [isPlaying, tick])
}

