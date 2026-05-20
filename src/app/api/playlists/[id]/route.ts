import { NextResponse } from "next/server"
import { getPlaylistById } from "@/mock/data"
import type { ApiResponse, Playlist } from "@/lib/types"

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const data = getPlaylistById(id)
  return NextResponse.json({ data, error: null } satisfies ApiResponse<Playlist>)
}
