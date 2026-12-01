import type { ReactNode } from 'react'
import { VideoPreview } from '@/components/VideoPreview'
import { Badge, Button, Card } from '@/components/ui'
import type { GeneratedVideo, Plan } from '@/domain/types'
import { cn } from '@/utils/cn'
import { formatDuration, formatWon } from '@/utils/format'

interface WatermarkCompareProps {
  video: GeneratedVideo
  plan: Plan
  videosPerMonth: number
  onRemoveWatermark: () => void
}

/** H1: 내 영상의 워터마크 있음/없음을 완성 직후 나란히 보여준다. */
export function WatermarkCompare({
  video,
  plan,
  videosPerMonth,
  onRemoveWatermark,
}: WatermarkCompareProps) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-bold">워터마크 없이 받아 보세요</h3>
        <Badge tone="brandSoft">크레딧 추가 차감 없음</Badge>
      </div>

      <div className="mt-4 flex justify-center gap-6">
        <CompareItem label="지금 (무료)">
          <VideoPreview video={video} watermark size="sm" />
        </CompareItem>
        <CompareItem label={`${plan.name}부터`} highlighted>
          <VideoPreview video={video} watermark={false} size="sm" />
        </CompareItem>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-muted">
        {plan.name}(월 {formatWon(plan.monthlyPrice)})로 바꾸면 이 영상을 워터마크 없이 다시 받아요.
        방금 만든 {formatDuration(video.durationSec)} 영상 기준으로 한 달에 약 {videosPerMonth}편을
        만들 수 있어요.
      </p>
      <Button block className="mt-4" onClick={onRemoveWatermark}>
        워터마크 없이 받기
      </Button>
    </Card>
  )
}

function CompareItem({
  label,
  highlighted = false,
  children,
}: {
  label: string
  highlighted?: boolean
  children: ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className={cn('text-xs font-semibold', highlighted ? 'text-brand' : 'text-ink-muted')}>
        {label}
      </span>
      {children}
    </div>
  )
}
