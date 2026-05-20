"use client"

import { useEffect, useMemo, useState } from "react"
import { apiGet } from "@/lib/api-client"
import type { ApiResponse } from "@/lib/types"

export function useApi<T>(path: string) {
  const [res, setRes] = useState<ApiResponse<T> | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const stablePath = useMemo(() => path, [path])

  useEffect(() => {
    let isCancelled = false
    setIsLoading(true)

    apiGet<T>(stablePath)
      .then((data) => {
        if (isCancelled) return
        setRes(data)
      })
      .catch((err: unknown) => {
        if (isCancelled) return
        setRes({
          data: null,
          error: {
            code: "UNKNOWN",
            message: err instanceof Error ? err.message : "未知错误",
          },
        })
      })
      .finally(() => {
        if (isCancelled) return
        setIsLoading(false)
      })

    return () => {
      isCancelled = true
    }
  }, [stablePath])

  return { ...res, isLoading } as const
}

