import type { ReactNode } from "react"
import { PhoneFrame } from "@/components/phone-frame"

export function PlayerShell({ children }: { children: ReactNode }) {
  return (
    <PhoneFrame className="bg-white">
      <div className="h-full overflow-y-auto pb-[max(18px,env(safe-area-inset-bottom))]">
        {children}
      </div>
    </PhoneFrame>
  )
}

