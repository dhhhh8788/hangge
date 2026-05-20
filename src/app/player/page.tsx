import { PlayerShell } from "@/components/player-shell"
import { PlayerPage } from "@/features/player/player-page"

export default function Page() {
  return (
    <PlayerShell>
      <PlayerPage />
    </PlayerShell>
  )
}

