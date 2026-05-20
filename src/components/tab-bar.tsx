"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { HomeIcon, ListMusicIcon, Music2Icon, SearchIcon, UserIcon, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type TabItem = {
  href: string
  label: string
  icon: LucideIcon
  match: (path: string) => boolean
  center?: boolean
}

const items: TabItem[] = [
  { href: "/", label: "推荐", icon: HomeIcon, match: (p: string) => p === "/" },
  {
    href: "/charts",
    label: "榜单",
    icon: ListMusicIcon,
    match: (p: string) => p.startsWith("/charts"),
  },
  {
    href: "/player",
    label: "播放",
    icon: Music2Icon,
    match: (p: string) => p.startsWith("/player"),
    center: true,
  },
  {
    href: "/search",
    label: "搜索",
    icon: SearchIcon,
    match: (p: string) => p.startsWith("/search"),
  },
  { href: "/me", label: "我的", icon: UserIcon, match: (p: string) => p.startsWith("/me") },
]

export function TabBar() {
  const pathname = usePathname()

  return (
    <div className="absolute inset-x-0 bottom-0 border-t border-black/5 bg-white/90 backdrop-blur">
      <nav className="grid grid-cols-5 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2">
        {items.map((it) => {
          const active = it.match(pathname)
          const Icon = it.icon

          return (
            <Link
              key={it.href}
              href={it.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-[11px] leading-none text-zinc-500 transition-colors",
                active && "text-[var(--tab-active)]",
              )}
            >
              <span
                className={cn(
                  "flex items-center justify-center",
                  it.center
                    ? "h-12 w-12 -translate-y-5 rounded-full bg-[var(--tab-active)] text-white shadow-[0_10px_30px_-12px_rgba(80,80,255,0.8)]"
                    : "h-9 w-9 rounded-full",
                  !it.center && active && "bg-[color-mix(in_oklab,var(--tab-active),white_86%)]",
                )}
              >
                <Icon className={cn(it.center ? "size-5" : "size-5")} />
              </span>
              <span className={cn(it.center && "-translate-y-5")}>{it.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
