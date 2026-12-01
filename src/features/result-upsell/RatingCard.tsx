import { useState } from 'react'
import { Badge, Card } from '@/components/ui'
import { cn } from '@/utils/cn'

const SCORES = [1, 2, 3, 4, 5] as const

interface RatingCardProps {
  refundCredits: number
  onRate: (score: number) => void
}

export function RatingCard({ refundCredits, onRate }: RatingCardProps) {
  const [score, setScore] = useState<number | null>(null)

  return (
    <Card tone="highlight">
      <h3 className="font-bold">이 영상 어땠어요?</h3>
      <p className="mt-1 text-sm text-ink-muted">
        10초면 끝나요. 남겨 주신 의견은 쇼더스 팀이 직접 보고 고쳐요.
      </p>
      <Badge tone="brandSoft" className="mt-3">
        이 영상에 쓴 {refundCredits}크레딧을 돌려드려요
      </Badge>
      <div className="mt-4 grid grid-cols-5 gap-2">
        {SCORES.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={score === value}
            onClick={() => {
              setScore(value)
              onRate(value)
            }}
            className={cn(
              'h-11 rounded-xl border text-sm font-semibold transition-colors',
              score === value
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-line hover:bg-surface-muted',
            )}
          >
            {value}
          </button>
        ))}
      </div>
      {score !== null && <p className="mt-3 text-sm text-success">고마워요! 의견이 전달됐어요.</p>}
    </Card>
  )
}
