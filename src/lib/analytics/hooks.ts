import { useContext, useEffect, useRef } from 'react'
import { TrackContext } from './context'
import type { AnalyticsEvent } from './events'
import type { Track } from './tracker'

export function useTrack(): Track {
  const track = useContext(TrackContext)
  if (!track) throw new Error('useTrack은 AnalyticsProvider 안에서만 쓸 수 있어요')
  return track
}

/**
 * 화면 노출처럼 한 번만 기록해야 하는 이벤트용.
 * StrictMode의 이펙트 이중 실행에도 한 번만 보낸다. null이면 보내지 않는다.
 */
export function useTrackOnce(event: AnalyticsEvent | null): void {
  const track = useTrack()
  const sent = useRef(false)

  useEffect(() => {
    if (!event || sent.current) return
    sent.current = true
    track(event)
  })
}
