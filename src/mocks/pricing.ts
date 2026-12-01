import type { CreditRules, Plan, PlanFeature } from '@/domain/types'

/** 가격·크레딧 데이터의 단일 출처. 화면은 숫자를 직접 쓰지 않고 이 값에서 계산한다. */
export const CREDIT_RULES: CreditRules = {
  referenceSeconds: 30,
  creditsPerReference: 6,
}

export const PLANS: readonly Plan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: '먼저 써보는 단계',
    monthlyPrice: 0,
    monthlyCredits: 50,
    features: [],
  },
  {
    id: 'creator',
    name: 'Creator',
    tagline: '내 채널 이름으로, 내 목소리로',
    monthlyPrice: 8900,
    monthlyCredits: 100,
    features: ['watermark_removal', 'voice_clone'],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: '매일 올리는 채널',
    monthlyPrice: 19800,
    monthlyCredits: 250,
    features: ['watermark_removal', 'voice_clone', 'output_4k', 'speaker_tracking', 'split_speakers'],
    featured: true,
  },
  {
    id: 'studio',
    name: 'Studio',
    tagline: '가장 많이 만드는 채널',
    monthlyPrice: 99000,
    monthlyCredits: 1300,
    features: ['watermark_removal', 'voice_clone', 'output_4k', 'speaker_tracking', 'split_speakers'],
  },
]

export const PLAN_FEATURE_LABEL: Record<PlanFeature, string> = {
  watermark_removal: '워터마크 제거',
  voice_clone: '보이스 디자인·클론',
  output_4k: '4K 출력',
  speaker_tracking: '화자 따라가기',
  split_speakers: '둘이 말하면 위아래로',
}

export const BILLING_POLICY = {
  refundDays: 14,
  promo: { creditMultiplier: 2, endsAt: '2026-12-31' },
} as const
