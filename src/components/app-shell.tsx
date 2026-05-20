"use client"

import type { ReactNode } from "react"
import { PhoneFrame } from "@/components/phone-frame"
import { MiniPlayer } from "@/components/mini-player"
import { TabBar } from "@/components/tab-bar"

type Props = {
  children: ReactNode
}

export function AppShell({ children }: Props) {
  return (
    <PhoneFrame>
      <div className="relative flex h-full flex-col">
        <div className="flex-1 overflow-y-auto pb-[172px]">{children}</div>
        <MiniPlayer />
        <TabBar />
      </div>
    </PhoneFrame>
  )
}

