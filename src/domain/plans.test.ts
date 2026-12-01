import { describe, expect, it } from 'vitest'
import { PLANS } from '@/mocks/pricing'
import { cheapestPlanWith, findPlan, recommendPlan } from './plans'

describe('recommendPlan', () => {
  it('featured 전략은 이유와 관계없이 추천 플랜(Pro)을 고른다', () => {
    expect(recommendPlan({ strategy: 'featured', reason: 'remove_watermark', plans: PLANS })).toBe(
      'pro',
    )
  })

  it('cheapest_for_need 전략은 워터마크 제거가 가능한 가장 저렴한 플랜(Creator)을 고른다', () => {
    expect(
      recommendPlan({ strategy: 'cheapest_for_need', reason: 'remove_watermark', plans: PLANS }),
    ).toBe('creator')
  })

  it('필요한 기능이 정해지지 않은 진입이면 추천 플랜으로 돌아간다', () => {
    expect(recommendPlan({ strategy: 'cheapest_for_need', reason: 'browse', plans: PLANS })).toBe(
      'pro',
    )
  })
})

describe('cheapestPlanWith', () => {
  it('4K 출력은 Pro부터 가능하다', () => {
    expect(cheapestPlanWith('output_4k', PLANS)?.id).toBe('pro')
  })
})

describe('findPlan', () => {
  it('없는 플랜 ID면 에러를 던진다', () => {
    // @ts-expect-error 의도적으로 잘못된 ID
    expect(() => findPlan('enterprise', PLANS)).toThrow()
  })
})
