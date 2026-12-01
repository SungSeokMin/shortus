import { Badge, Button } from '@/components/ui'
import type { VideoSource } from '@/domain/types'
import { formatDuration } from '@/utils/format'

interface VideoHomeProps {
  source: VideoSource
  onSubmit: () => void
}

/** 소재 찾기에서 유튜브 영상의 '쇼츠 만들기'를 눌러 링크가 채워진 홈 */
export function VideoHome({ source, onSubmit }: VideoHomeProps) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-8 pt-24 pb-10 text-center">
      <h1 className="text-4xl leading-tight font-extrabold">
        링크 하나면
        <br />
        숏폼이 나와요
      </h1>
      <p className="mt-3 text-sm text-ink-muted">기사·유튜브 링크 하나로 숏폼 제작까지 한 번에</p>

      <form
        className="mt-8 flex w-full items-center gap-2 rounded-full border-2 border-ink bg-surface p-1.5 pl-3"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <Badge tone="brandSoft">유튜브 영상</Badge>
        <p className="min-w-0 flex-1 truncate text-left text-sm text-ink">{source.title}</p>
        <Button type="submit">만들기 →</Button>
      </form>

      <div className="mt-4 w-full rounded-card border border-line bg-surface p-4 text-left">
        <p className="text-sm font-semibold">{source.title}</p>
        <p className="mt-0.5 text-xs text-ink-muted">
          {source.channel} · {formatDuration(source.durationSec)} · 하이라이트를 골라 클립으로 만들어요
        </p>
      </div>
      <p className="mt-3 text-xs text-ink-subtle">
        예상 {source.analysisCredits}크레딧 · 분석할 때 차감
      </p>
    </div>
  )
}
