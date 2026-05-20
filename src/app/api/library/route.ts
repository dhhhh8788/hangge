import { NextResponse } from "next/server"
import { getLibrary } from "@/mock/data"
import type { ApiResponse, Song } from "@/lib/types"

type LibraryType = "history" | "liked" | "downloads" | "local"

type Data = {
  title: string
  songs: Song[]
}

export function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const type = (searchParams.get("type") || "history") as LibraryType
  const data = getLibrary(type)
  return NextResponse.json({ data, error: null } satisfies ApiResponse<Data>)
}

