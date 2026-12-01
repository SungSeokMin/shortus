import { useState, useSyncExternalStore } from 'react'
import { Button, RadioCard } from '@/components/ui'
import type { MemorySink, TrackedEvent } from '@/lib/analytics'
import { ARM_LABEL, ARMS, type Arm } from '@/lib/experiment/arms'
import { formatClock } from '@/utils/format'

interface ExperimentPanelProps {
  arm: Arm
  onArmChange: (arm: Arm) => void
  sink: MemorySink
}

/** 데모·검증용 패널: 변형 전환과 이벤트 로그를 화면에서 바로 확인한다. */
export function ExperimentPanel({ arm, onArmChange, sink }: ExperimentPanelProps) {
  const events = useSyncExternalStore(sink.subscribe, sink.getSnapshot)
  const [open, setOpen] = useState(true)

  return (
    <aside
      aria-label="실험 패널"
      className="fixed right-4 bottom-4 z-40 w-80 rounded-card border border-line bg-surface shadow-float"
    >
      <header className="flex items-center justify-between px-4 py-2.5">
        <span className="text-sm font-bold">실험 패널</span>
        <Button intent="ghost" size="sm" onClick={() => setOpen((value) => !value)}>
          {open ? '접기' : '펼치기'}
        </Button>
      </header>

      {open && (
        <div className="space-y-4 border-t border-line px-4 py-3">
          <div>
            <p className="mb-2 text-xs font-semibold text-ink-muted">변형</p>
            <div className="flex flex-col gap-1.5">
              {ARMS.map((value) => (
                <RadioCard
                  key={value}
                  name="arm"
                  value={value}
                  checked={value === arm}
                  onSelect={onArmChange}
                  className="p-2.5 text-sm"
                >
                  {ARM_LABEL[value]}
                </RadioCard>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-ink-muted">
              이벤트 로그 ({events.length})
            </p>
            <ol className="max-h-48 space-y-1.5 overflow-y-auto font-mono text-xs">
              {events.map((event, index) => (
                <li key={`${event.at}-${index}`} className="flex justify-between gap-2">
                  <span className="min-w-0 truncate text-ink" title={describe(event)}>
                    {event.name}
                    <span className="text-ink-subtle"> {describe(event)}</span>
                  </span>
                  <span className="shrink-0 text-ink-subtle">{formatClock(event.at)}</span>
                </li>
              ))}
            </ol>
          </div>

          <a href="?view=ds" className="block text-xs font-semibold text-brand">
            디자인 시스템 보기 →
          </a>
        </div>
      )}
    </aside>
  )
}

/** name·arm·at을 뺀 나머지 속성을 짧게 보여준다. */
function describe(event: TrackedEvent): string {
  const { name: _name, arm: _arm, at: _at, ...props } = event
  const entries = Object.entries(props)
  return entries.length ? entries.map(([key, value]) => `${key}=${String(value)}`).join(' ') : ''
}
