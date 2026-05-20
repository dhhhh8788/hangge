import type { ApiResponse } from "@/lib/types"

export async function apiGet<T>(path: string, init?: RequestInit) {
  const res = await fetch(path, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
  })

  if (!res.ok) {
    const text = await res.text().catch(() => "")
    return {
      data: null,
      error: { code: "HTTP_ERROR", message: text || `请求失败: ${res.status}` },
    } satisfies ApiResponse<T>
  }

  return (await res.json()) as ApiResponse<T>
}

