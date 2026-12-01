import { Badge } from '@/components/ui'
import type { Plan, PlanFeature } from '@/domain/types'
import { formatWon } from '@/utils/format'

interface PlanOptionProps {
  plan: Plan
  volumeLabel: string
  isCurrent: boolean
  isRecommended: boolean
  promoMultiplier: number
  expanded: boolean
  featureLabels: Record<PlanFeature, string>
}

/** RadioCard 안에 들어가는 플랜 한 줄의 내용 */
export function PlanOption({
  plan,
  volumeLabel,
  isCurrent,
  isRecommended,
  promoMultiplier,
  expanded,
  featureLabels,
}: PlanOptionProps) {
  const isPaid = plan.monthlyPrice > 0

  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold italic">{plan.name}</span>
            {isRecommended && <Badge tone="brand">추천</Badge>}
            {isCurrent && <Badge>현재 플랜</Badge>}
          </div>
          <p className="mt-0.5 text-xs text-ink-muted">{plan.tagline}</p>
        </div>
        <div className="text-right">
          <p className="font-bold">{formatWon(plan.monthlyPrice)}/월</p>
          <p className="text-xs text-ink-muted">{volumeLabel}</p>
          {isPaid && (
            <Badge tone="brandSoft" className="mt-1">
              첫 달 {promoMultiplier}배
            </Badge>
          )}
        </div>
      </div>

      {expanded && plan.features.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {plan.features.map((feature) => (
            <li key={feature}>
              <Badge>{featureLabels[feature]}</Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
