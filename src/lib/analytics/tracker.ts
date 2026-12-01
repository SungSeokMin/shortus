import type { AnalyticsEvent, ExperimentContext, TrackedEvent } from './events'

/** 이벤트를 받는 곳. 실제 서비스에서는 Amplitude·GA 같은 도구로 교체한다. */
export interface AnalyticsSink {
  send(event: TrackedEvent): void
}

export const consoleSink: AnalyticsSink = {
  send(event) {
    console.info(`[analytics] ${event.name}`, event)
  },
}

/** 화면의 실험 패널이 구독하는 메모리 저장소 */
export interface MemorySink extends AnalyticsSink {
  subscribe(listener: () => void): () => void
  getSnapshot(): readonly TrackedEvent[]
}

export function createMemorySink(limit = 50): MemorySink {
  let events: readonly TrackedEvent[] = []
  const listeners = new Set<() => void>()

  return {
    send(event) {
      events = [event, ...events].slice(0, limit)
      listeners.forEach((listener) => listener())
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    getSnapshot: () => events,
  }
}

export type Track = (event: AnalyticsEvent) => void

/** 모든 이벤트에 실험 배정과 시각을 붙여 등록된 곳으로 보낸다. */
export function createTracker(
  context: ExperimentContext,
  sinks: readonly AnalyticsSink[],
): Track {
  return (event) => {
    const tracked: TrackedEvent = { ...event, ...context, at: Date.now() }
    sinks.forEach((sink) => sink.send(tracked))
  }
}
