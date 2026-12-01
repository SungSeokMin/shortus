import type { ReactNode } from 'react'
import { TrackContext } from './context'
import type { Track } from './tracker'

export function AnalyticsProvider({ track, children }: { track: Track; children: ReactNode }) {
  return <TrackContext value={track}>{children}</TrackContext>
}
