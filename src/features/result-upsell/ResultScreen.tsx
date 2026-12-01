import { VideoPreview } from '@/components/VideoPreview'
import { Button, Toast } from '@/components/ui'
import type { GeneratedVideo, Plan, UpsellEntry } from '@/domain/types'
import type { ArmConfig } from '@/lib/experiment/arms'
import { formatDuration } from '@/utils/format'
import { ChannelConnectModal } from './ChannelConnectModal'
import { DownloadChoiceModal } from './DownloadChoiceModal'
import { RatingCard } from './RatingCard'
import { useResultUpsell } from './useResultUpsell'
import { WatermarkCompare } from './WatermarkCompare'
import { WatermarkPeek } from './WatermarkPeek'

interface ResultScreenProps {
  config: ArmConfig
  video: GeneratedVideo
  plans: readonly Plan[]
  refundDays: number
  onEnterBilling: (entry: UpsellEntry) => void
}

const REFINE_ACTIONS = ['디자인 변경', '대본 변경', '이전 버전', '고급 에디터'] as const

export function ResultScreen({
  config,
  video,
  plans,
  refundDays,
  onEnterBilling,
}: ResultScreenProps) {
  const upsell = useResultUpsell({ config, video, plans, onEnterBilling })

  return (
    <div className="mx-auto flex max-w-5xl gap-10 px-8 py-10">
      <section className="flex flex-col items-center">
        <VideoPreview video={video} watermark={!upsell.peek.visible} />
        {!config.watermarkCompare && (
          <WatermarkPeek
            visible={upsell.peek.visible}
            plan={upsell.upsellPlan}
            creditsPerVideo={video.chargedCredits}
            videosPerMonth={upsell.videosPerMonth}
            onToggle={upsell.peek.toggle}
            onUpgrade={upsell.peek.upgrade}
          />
        )}
      </section>

      <section className="flex min-w-0 flex-1 flex-col gap-5">
        <VideoSummary video={video} />

        <div className="grid grid-cols-2 gap-3">
          <Button size="lg" onClick={upsell.requestDownload}>
            PC에 저장
          </Button>
          <Button size="lg" intent="secondary">
            채널에 올리기
          </Button>
        </div>

        {config.watermarkCompare && (
          <WatermarkCompare
            video={video}
            plan={upsell.upsellPlan}
            videosPerMonth={upsell.videosPerMonth}
            onRemoveWatermark={upsell.compare.removeWatermark}
          />
        )}

        <RatingCard refundCredits={video.chargedCredits} />

        <div>
          <h3 className="mb-2 text-sm font-semibold text-ink-muted">다듬기</h3>
          <div className="grid grid-cols-2 gap-2">
            {REFINE_ACTIONS.map((label) => (
              <Button
                key={label}
                intent="secondary"
                onClick={() => upsell.notify(`'${label}'은 프로토타입 범위 밖이에요`)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <ChannelConnectModal open={upsell.channelModal.open} onClose={upsell.channelModal.close} />
      <DownloadChoiceModal
        open={upsell.downloadChoice.open}
        plan={upsell.upsellPlan}
        refundDays={refundDays}
        onClose={upsell.downloadChoice.close}
        onKeepWatermark={upsell.downloadChoice.keepWatermark}
        onRemoveWatermark={upsell.downloadChoice.removeWatermark}
      />
      <Toast message={upsell.toastMessage} />
    </div>
  )
}

function VideoSummary({ video }: { video: GeneratedVideo }) {
  return (
    <div>
      <p className="text-sm font-semibold text-success">✓ 다 만들었어요</p>
      <h1 className="mt-2 text-2xl leading-snug font-bold">{video.title}</h1>
      <p className="mt-2 text-sm text-ink-muted">
        {formatDuration(video.durationSec)} · {video.width}×{video.height} · 크레딧 예상 약{' '}
        {video.estimatedCredits} → 실제 {video.chargedCredits}
      </p>
    </div>
  )
}
