import { Button, Card } from '@/components/ui'
import type { VideoSource } from '@/domain/types'
import type { Delegation } from '@/lib/experiment/manual'

const STEPS = ['가져오기', '말 듣기', '후보 고르기'] as const

interface AnalyzingScreenProps {
  source: VideoSource
  delegation: Delegation
  onRestart: () => void
}

/** 분석 시작 직후 화면. 이 실험의 측정은 분석 시작까지라 이후 단계는 만들지 않았다. */
export function AnalyzingScreen({ source, delegation, onRestart }: AnalyzingScreenProps) {
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-5 px-8 pt-20 pb-10">
      <div>
        <p className="text-xs text-ink-muted">{source.channel} · 유튜브 영상</p>
        <h1 className="mt-1 text-xl font-bold">{source.title}</h1>
      </div>

      <Card>
        <p className="font-semibold">좋은 장면을 찾고 있어요</p>
        <ol className="mt-3 space-y-2 text-sm">
          {STEPS.map((step, index) => (
            <li key={step} className="flex items-center gap-3">
              <span className="flex size-6 items-center justify-center rounded-full bg-surface-muted text-xs font-bold text-ink-subtle">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-ink-muted">
          {delegation === 'confirm_first'
            ? '분석이 끝나면 후보를 보여 드려요. 고른 뒤에 영상으로 만들어요.'
            : '분석이 끝나면 AI가 고른 후보로 바로 영상을 만들어요.'}
        </p>
      </Card>

      <p className="text-xs text-ink-muted">
        후보 고르기부터는 프로토타입 범위 밖이에요. 실제 쇼더스에서는 이 영상 분석에 약 3분 걸렸어요.
      </p>
      <Button intent="secondary" onClick={onRestart}>
        처음으로
      </Button>
    </div>
  )
}
