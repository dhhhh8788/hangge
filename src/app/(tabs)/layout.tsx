import type { ReactNode } from "react"
import { AppShell } from "@/components/app-shell"

type Props = {
  children: ReactNode
}

export default function TabsLayout({ children }: Props) {
  return <AppShell>{children}</AppShell>
}

