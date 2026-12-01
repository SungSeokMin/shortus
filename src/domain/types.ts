export type PlanId = 'free' | 'creator' | 'pro' | 'studio'

export type PlanFeature =
  | 'watermark_removal'
  | 'voice_clone'
  | 'output_4k'
  | 'speaker_tracking'
  | 'split_speakers'

export interface Plan {
  id: PlanId
  name: string
  tagline: string
  monthlyPrice: number
  monthlyCredits: number
  features: readonly PlanFeature[]
  /** 요금제 화면에서 기본으로 내세우는 플랜 */
  featured?: boolean
}

export interface CreditRules {
  /** 기준 쇼츠 길이(초) */
  referenceSeconds: number
  /** 기준 길이 쇼츠 1편에 드는 크레딧 */
  creditsPerReference: number
}

export interface GeneratedVideo {
  id: string
  title: string
  /** 화면 상단 제목 두 줄. 두 번째 줄은 강조색 */
  headline: readonly [string, string]
  caption: string
  durationSec: number
  width: number
  height: number
  sourceDomain: string
  estimatedCredits: number
  chargedCredits: number
}

export interface CreditBalance {
  monthly: { used: number; total: number; resetsAt: string }
  welcome: { remaining: number; expiresAt: string }
}

/** 사용자가 요금제 화면에 들어오게 된 이유 */
export type UpsellReason = 'remove_watermark' | 'browse'

/** 결과 화면에서 요금제 화면으로 넘기는 진입 맥락 */
export interface UpsellEntry {
  reason: UpsellReason
  recommendedPlan: PlanId
}

/** 쇼츠를 만들 원본(기사 링크 등)과 생성 전 크레딧 안내 */
export interface CreateSource {
  url: string
  domain: string
  title: string
  /** 원본에서 가져온 사진 수 */
  importedMediaCount: number
  /** 화면을 꽉 채우는 데 필요한 사진 수 */
  recommendedMediaCount: number
  estimatedCredits: number
  maxCredits: number
}
