import { NextResponse } from "next/server"
import { getCharts } from "@/mock/data"
import type { ApiResponse, Chart, ChartTab } from "@/lib/types"

export function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const tab = (searchParams.get("tab") || "all") as ChartTab
  const data = getCharts(tab)
  return NextResponse.json({ data, error: null } satisfies ApiResponse<Chart[]>)
}

