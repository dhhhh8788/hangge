"use client"

import { create } from "zustand"
import type { Song } from "@/lib/types"

export type PlayMode = "loop" | "shuffle" | "list"

export type PlayerState = {
  currentSong: Song | null
  queue: Song[]
  queueIndex: number
  isPlaying: boolean
  positionSec: number
  durationSec: number
  playMode: PlayMode
  likedSongIds: Record<string, true>
}

export type PlayerActions = {
  setQueue: (queue: Song[], index: number) => void
  playSong: (song: Song, queue?: Song[]) => void
  togglePlay: () => void
  seek: (positionSec: number) => void
  next: () => void
  prev: () => void
  tick: (deltaSec: number) => void
  toggleLikeSong: (songId: string) => void
  setPlayMode: (mode: PlayMode) => void
}

export const usePlayerStore = create<PlayerState & PlayerActions>((set, get) => ({
  currentSong: null,
  queue: [],
  queueIndex: 0,
  isPlaying: false,
  positionSec: 0,
  durationSec: 0,
  playMode: "list",
  likedSongIds: {},

  setQueue: (queue, index) => {
    const i = Math.min(Math.max(index, 0), Math.max(queue.length - 1, 0))
    const song = queue[i] ?? null
    set({
      queue,
      queueIndex: i,
      currentSong: song,
      positionSec: 0,
      durationSec: song?.durationSec ?? 0,
      isPlaying: Boolean(song),
    })
  },

  playSong: (song, queue) => {
    const currentQueue = queue ?? get().queue
    const index =
      currentQueue.findIndex((s) => s.id === song.id) >= 0
        ? currentQueue.findIndex((s) => s.id === song.id)
        : 0
    set({
      queue: currentQueue.length ? currentQueue : [song],
      queueIndex: index,
      currentSong: song,
      positionSec: 0,
      durationSec: song.durationSec,
      isPlaying: true,
    })
  },

  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),

  seek: (positionSec) => {
    const d = get().durationSec || 0
    const p = Math.max(0, Math.min(positionSec, d))
    set({ positionSec: p })
  },

  next: () => {
    const { queue, queueIndex, playMode } = get()
    if (!queue.length) return

    if (playMode === "shuffle") {
      const nextIndex = Math.floor(Math.random() * queue.length)
      const song = queue[nextIndex]!
      set({
        queueIndex: nextIndex,
        currentSong: song,
        positionSec: 0,
        durationSec: song.durationSec,
        isPlaying: true,
      })
      return
    }

    const nextIndex = queueIndex + 1 >= queue.length ? 0 : queueIndex + 1
    const song = queue[nextIndex]!
    set({
      queueIndex: nextIndex,
      currentSong: song,
      positionSec: 0,
      durationSec: song.durationSec,
      isPlaying: true,
    })
  },

  prev: () => {
    const { queue, queueIndex } = get()
    if (!queue.length) return
    const nextIndex = queueIndex - 1 < 0 ? queue.length - 1 : queueIndex - 1
    const song = queue[nextIndex]!
    set({
      queueIndex: nextIndex,
      currentSong: song,
      positionSec: 0,
      durationSec: song.durationSec,
      isPlaying: true,
    })
  },

  tick: (deltaSec) => {
    const { isPlaying, positionSec, durationSec, playMode } = get()
    if (!isPlaying || durationSec <= 0) return

    const nextPos = positionSec + deltaSec
    if (nextPos < durationSec) {
      set({ positionSec: nextPos })
      return
    }

    if (playMode === "loop") {
      set({ positionSec: 0 })
      return
    }

    get().next()
  },

  toggleLikeSong: (songId) =>
    set((s) => {
      const next = { ...s.likedSongIds }
      if (next[songId]) delete next[songId]
      else next[songId] = true
      return { likedSongIds: next }
    }),

  setPlayMode: (mode) => set({ playMode: mode }),
}))

