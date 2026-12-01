import { useState, useSyncExternalStore } from 'react'
import { Button, RadioCard } from '@/components/ui'
import type { MemorySink, TrackedEvent } from '@/lib/analytics'
import type { ExperimentDefinition } from '@/lib/experiment/experiment'
import { formatClock } from '@/utils/format'

interface ExperimentControl<V extends string> {
  title: string
  experiment: ExperimentDefinition<V>
  value: V
  onChange: (value: V) => void
}

interface ExperimentPanelProps<A extends string, F extends string, M extends string> {
  upsell: ExperimentControl<A>
  flow: ExperimentControl<F>
  manual: ExperimentControl<M>
  links: readonly { label: string; href: string }[]
  sink: MemorySink
}

/** 데모·검증용 패널: 변형 전환과 이벤트 로그를 화면에서 바로 확인한다. */
export function ExperimentPanel<A extends string, F extends string, M extends string>({
  upsell,
  flow,
  manual,
  links,
  sink,
}: ExperimentPanelProps<A, F, M>) {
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
          <VariantPicker {...flow} />
          <VariantPicker {...manual} />
          <VariantPicker {...upsell} />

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

          <nav aria-label="바로가기" className="flex flex-wrap gap-x-3 gap-y-1">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-xs font-semibold text-brand">
                {link.label} →
              </a>
            ))}
          </nav>
        </div>
      )}
    </aside>
  )
}

function VariantPicker<V extends string>({ title, experiment, value, onChange }: ExperimentControl<V>) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold text-ink-muted">{title}</p>
      <div className="flex flex-col gap-1.5">
        {experiment.variants.map((variant) => (
          <RadioCard
            key={variant}
            name={experiment.key}
            value={variant}
            checked={variant === value}
            onSelect={onChange}
            className="p-2.5 text-sm"
          >
            {experiment.labels[variant]}
          </RadioCard>
        ))}
      </div>
    </div>
  )
}

/** name·실험 배정·시각을 뺀 나머지 속성을 짧게 보여준다. */
function describe(event: TrackedEvent): string {
  const { name: _name, arm: _arm, flow: _flow, manual: _manual, at: _at, ...props } = event
  return Object.entries(props)
    .map(([key, value]) => `${key}=${String(value)}`)
    .join(' ')
}
