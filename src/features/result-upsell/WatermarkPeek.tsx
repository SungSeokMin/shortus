import { Button } from '@/components/ui'
import type { Plan } from '@/domain/types'
import { formatWon } from '@/utils/format'

interface WatermarkPeekProps {
  visible: boolean
  plan: Plan
  creditsPerVideo: number
  videosPerMonth: number
  onToggle: () => void
  onUpgrade: () => void
}

/** 대조군: 현재 쇼더스처럼 사용자가 직접 눌러야만 워터마크 없는 버전과 업셀이 보인다. */
export function WatermarkPeek({
  visible,
  plan,
  creditsPerVideo,
  videosPerMonth,
  onToggle,
  onUpgrade,
}: WatermarkPeekProps) {
  return (
    <div className="mt-3 flex w-72 flex-col items-center gap-2 text-center">
      <Button intent="ghost" size="sm" onClick={onToggle}>
        {visible ? '지금 영상 보기' : '워터마크 없이 보기'}
      </Button>
      {visible && (
        <div className="space-y-2 text-xs text-ink-muted">
          <p>
            {plan.name}(월 {formatWon(plan.monthlyPrice)})로 바꾸면 이 영상을 워터마크 없이 다시
            받아요. 크레딧은 더 들지 않아요.
          </p>
          <p>
            이 영상은 {creditsPerVideo}크레딧 · {plan.name}는 한 달 약 {videosPerMonth}편
          </p>
          <Button intent="secondary" size="sm" onClick={onUpgrade}>
            {plan.name}로 바꾸기
          </Button>
        </div>
      )}
    </div>
  )
}
