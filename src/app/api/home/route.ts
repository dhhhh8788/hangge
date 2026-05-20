import { NextResponse } from "next/server"
import { getHomeData } from "@/mock/data"
import type { ApiResponse, HomeData } from "@/lib/types"

export function GET() {
  const data = getHomeData()
  return NextResponse.json({ data, error: null } satisfies ApiResponse<HomeData>)
}

