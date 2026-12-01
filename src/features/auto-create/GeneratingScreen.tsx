import { useEffect, useRef, useState } from 'react'
import { Card } from '@/components/ui'
import type { CreateSource } from '@/domain/types'
import type { FlowConfig } from '@/lib/experiment/flows'
import { cn } from '@/utils/cn'

const STEPS = ['대본', '나레이션', '디자인', '만들기'] as const

interface GeneratingScreenProps {
  source: CreateSource
  photoStep: FlowConfig['photoStep']
  /** 데모용 단계당 시간. 실제 생성은 1~3분 걸린다. */
  stepDurationMs: number
  onComplete: () => void
}

export function GeneratingScreen({
  source,
  photoStep,
  stepDurationMs,
  onComplete,
}: GeneratingScreenProps) {
  const [doneCount, setDoneCount] = useState(0)
  const completed = useRef(false)

  useEffect(() => {
    if (doneCount >= STEPS.length) {
      // StrictMode의 이펙트 이중 실행에도 완료 처리는 한 번만
      if (!completed.current) {
        completed.current = true
        onComplete()
      }
      return
    }
    const timer = setTimeout(() => setDoneCount((count) => count + 1), stepDurationMs)
    return () => clearTimeout(timer)
  }, [doneCount, stepDurationMs, onComplete])

  const percent = Math.round((doneCount / STEPS.length) * 100)

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-5 px-8 pt-20 pb-10">
      <div>
        <p className="text-xs text-ink-muted">{source.domain}</p>
        <h1 className="mt-1 text-xl font-bold">{source.title}</h1>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <p className="font-semibold">만들고 있어요</p>
          <p className="text-sm font-bold text-brand">{percent}%</p>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
          <div
            className="h-full bg-brand transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <ol className="space-y-2">
        {STEPS.map((step, index) => {
          const state = index < doneCount ? 'done' : index === doneCount ? 'active' : 'todo'
          return (
            <li key={step} className="flex items-center gap-3 text-sm">
              <span
                className={cn(
                  'flex size-6 items-center justify-center rounded-full text-xs font-bold',
                  state === 'done' && 'bg-ink text-white',
                  state === 'active' && 'bg-brand text-white',
                  state === 'todo' && 'bg-surface-muted text-ink-subtle',
                )}
              >
                {state === 'done' ? '✓' : index + 1}
              </span>
              <span className={cn(state === 'todo' ? 'text-ink-subtle' : 'font-semibold')}>
                {step}
              </span>
            </li>
          )
        })}
      </ol>

      <p className="text-xs text-ink-muted">닫아도 계속 만들어요. 다 되면 알림함에 남겨 둘게요.</p>

      {photoStep === 'after_result' && (
        <Card padding="sm" className="text-sm">
          <p className="font-semibold">사진을 더 넣고 싶다면</p>
          <p className="mt-1 text-ink-muted">
            완성된 뒤 <strong className="text-ink">다듬기 › 사진·영상 바꾸기</strong>에서 장면마다
            바꿀 수 있어요. 크레딧은 더 들지 않아요.
          </p>
        </Card>
      )}
    </div>
  )
}
