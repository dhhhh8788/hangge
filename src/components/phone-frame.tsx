"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type Props = {
  children: ReactNode
  className?: string
}

export function PhoneFrame({ children, className }: Props) {
  return (
    <div className="mx-auto w-full">
      <div
        className={cn(
          "relative mx-auto h-dvh w-full max-w-[430px] overflow-hidden bg-[var(--app-bg)] sm:my-6 sm:rounded-[36px] sm:border sm:border-black/5 sm:shadow-[0_18px_60px_-24px_rgba(0,0,0,0.35)]",
          className,
        )}
      >
        {children}
      </div>
    </div>
  )
}

