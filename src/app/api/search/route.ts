import { NextResponse } from "next/server"
import { searchAll } from "@/mock/data"
import type { ApiResponse, Playlist, Song } from "@/lib/types"

type Data = {
  songs: Song[]
  playlists: Array<Pick<Playlist, "id" | "title" | "coverUrl">>
}

export function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get("q") ?? ""
  const data = searchAll(q) satisfies Data
  return NextResponse.json({ data, error: null } satisfies ApiResponse<Data>)
}

