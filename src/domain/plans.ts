import type { Plan, PlanFeature, PlanId, UpsellReason } from './types'

/**
 * 플랜 추천 전략
 * - featured: 요금제 화면이 내세우는 플랜을 그대로 추천 (현재 쇼더스 방식)
 * - cheapest_for_need: 사용자가 원하는 기능을 가진 가장 저렴한 플랜을 추천
 */
export type PlanStrategy = 'featured' | 'cheapest_for_need'

const FEATURE_FOR_REASON: Partial<Record<UpsellReason, PlanFeature>> = {
  remove_watermark: 'watermark_removal',
}

export function findPlan(id: PlanId, plans: readonly Plan[]): Plan {
  const plan = plans.find((p) => p.id === id)
  if (!plan) throw new Error(`Unknown plan: ${id}`)
  return plan
}

export function cheapestPlanWith(feature: PlanFeature, plans: readonly Plan[]): Plan | undefined {
  return plans
    .filter((p) => p.features.includes(feature))
    .reduce<Plan | undefined>(
      (cheapest, p) => (!cheapest || p.monthlyPrice < cheapest.monthlyPrice ? p : cheapest),
      undefined,
    )
}

function featuredPlan(plans: readonly Plan[]): Plan {
  const plan = plans.find((p) => p.featured)
  if (!plan) throw new Error('No featured plan')
  return plan
}

export function recommendPlan(params: {
  strategy: PlanStrategy
  reason: UpsellReason
  plans: readonly Plan[]
}): PlanId {
  const { strategy, reason, plans } = params
  const fallback = featuredPlan(plans)
  if (strategy === 'featured') return fallback.id

  const neededFeature = FEATURE_FOR_REASON[reason]
  if (!neededFeature) return fallback.id
  return cheapestPlanWith(neededFeature, plans)?.id ?? fallback.id
}
