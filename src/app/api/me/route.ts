import { NextResponse } from "next/server"
import { getMeData } from "@/mock/data"
import type { ApiResponse, MeData } from "@/lib/types"

export function GET() {
  const data = getMeData()
  return NextResponse.json({ data, error: null } satisfies ApiResponse<MeData>)
}

