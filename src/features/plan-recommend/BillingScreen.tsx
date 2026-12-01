import { useState } from 'react'
import { VideoPreview } from '@/components/VideoPreview'
import { Badge, Button, Modal, RadioCard } from '@/components/ui'
import { monthlyVideoCount } from '@/domain/credits'
import { findPlan } from '@/domain/plans'
import type {
  CreditRules,
  GeneratedVideo,
  Plan,
  PlanFeature,
  PlanId,
  UpsellEntry,
} from '@/domain/types'
import { useTrack } from '@/lib/analytics'
import type { ArmConfig } from '@/lib/experiment/arms'
import { formatDuration, formatMonthDay } from '@/utils/format'
import { PlanOption } from './PlanOption'

interface BillingPolicy {
  refundDays: number
  promo: { creditMultiplier: number; endsAt: string }
}

interface BillingScreenProps {
  config: ArmConfig
  entry: UpsellEntry
  video: GeneratedVideo
  plans: readonly Plan[]
  currentPlan: PlanId
  creditRules: CreditRules
  policy: BillingPolicy
  featureLabels: Record<PlanFeature, string>
  onBack: () => void
}

export function BillingScreen({
  config,
  entry,
  video,
  plans,
  currentPlan,
  creditRules,
  policy,
  featureLabels,
  onBack,
}: BillingScreenProps) {
  const track = useTrack()
  const [selectedId, setSelectedId] = useState<PlanId>(entry.recommendedPlan)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const selectedPlan = findPlan(selectedId, plans)
  const showOwnVideo = config.volumeBasis === 'this_video'
  const creditsPerVideo = showOwnVideo ? video.chargedCredits : creditRules.creditsPerReference

  const volumeLabel = (plan: Plan) => {
    const count = monthlyVideoCount(plan, creditsPerVideo)
    return showOwnVideo
      ? `내 ${formatDuration(video.durationSec)} 영상 기준 월 약 ${count}편`
      : `약 ${count}편/월`
  }

  const selectPlan = (id: PlanId) => {
    setSelectedId(id)
    track({ name: 'plan_selected', plan: id })
  }

  const subscribe = () => {
    track({ name: 'subscribe_clicked', plan: selectedId })
    setCheckoutOpen(true)
  }

  return (
    <div className="mx-auto max-w-5xl px-8 py-10">
      <Button intent="ghost" size="sm" onClick={onBack}>
        ← 결과로 돌아가기
      </Button>
      <h1 className="mt-4 text-2xl font-bold">구독/결제</h1>

      <div className="mt-4 flex items-center justify-center gap-2 rounded-card border border-line bg-surface px-4 py-3 text-sm">
        <Badge tone="success">환불 보장</Badge>
        모든 유료 플랜은 결제 후 {policy.refundDays / 7}주 안에 전액 환불돼요 · 사유를 묻지 않아요
      </div>

      <div className="mt-6 flex gap-8">
        {showOwnVideo && (
          <aside className="flex flex-col items-center gap-3">
            <VideoPreview video={video} watermark={false} />
            <p className="w-72 text-center text-sm text-ink-muted">
              구독하면 방금 만든 이 영상을 워터마크 없이 다시 받아요
            </p>
          </aside>
        )}

        <section className="flex min-w-0 flex-1 flex-col gap-3">
          <p className="rounded-card bg-brand px-4 py-2.5 text-center text-sm font-semibold text-white">
            지금 구독하면 첫 달 크레딧 {policy.promo.creditMultiplier}배 ·{' '}
            {formatMonthDay(policy.promo.endsAt)}까지
          </p>

          <div role="radiogroup" aria-label="플랜 선택" className="flex flex-col gap-3">
            {plans.map((plan) => (
              <RadioCard
                key={plan.id}
                name="plan"
                value={plan.id}
                checked={plan.id === selectedId}
                onSelect={selectPlan}
              >
                <PlanOption
                  plan={plan}
                  volumeLabel={volumeLabel(plan)}
                  isCurrent={plan.id === currentPlan}
                  isRecommended={plan.id === entry.recommendedPlan}
                  promoMultiplier={policy.promo.creditMultiplier}
                  expanded={plan.id === selectedId}
                  featureLabels={featureLabels}
                />
              </RadioCard>
            ))}
          </div>

          <Button size="lg" block onClick={subscribe} disabled={selectedId === currentPlan}>
            {selectedId === currentPlan ? '이용 중인 플랜이에요' : `${selectedPlan.name} 구독하기`}
          </Button>
        </section>
      </div>

      <Modal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        title="여기부터는 결제 단계예요"
        footer={<Button onClick={() => setCheckoutOpen(false)}>확인</Button>}
      >
        <p className="text-sm leading-relaxed text-ink-muted">
          실제 서비스에서는 나이 확인 → 카드 등록 → 결제로 이어져요. 이 프로토타입은
          <strong className="text-ink"> 구독하기 클릭(subscribe_clicked)</strong>을 전환 지표로 기록하고
          여기서 멈춰요.
        </p>
      </Modal>
    </div>
  )
}
