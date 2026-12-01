import type { CreditBalance, CreditRules, Plan } from './types'

/**
 * 쇼츠 길이로 차감 크레딧을 추정한다.
 * 단가를 소수(0.2/초)가 아니라 정수 비율(6크레딧/30초)로 계산해 부동소수점 오차를 피한다.
 */
export function estimateShortsCredits(durationSec: number, rules: CreditRules): number {
  if (durationSec <= 0) return 0
  return Math.ceil((durationSec * rules.creditsPerReference) / rules.referenceSeconds)
}

/** 편당 크레딧 기준으로 플랜이 한 달에 만들 수 있는 편수 */
export function monthlyVideoCount(
  plan: Pick<Plan, 'monthlyCredits'>,
  creditsPerVideo: number,
): number {
  if (creditsPerVideo <= 0) return 0
  return Math.floor(plan.monthlyCredits / creditsPerVideo)
}

/** 월 크레딧 잔여분과 가입 환영 크레딧을 합친 사용 가능 크레딧 */
export function remainingCredits(balance: CreditBalance): number {
  const monthlyLeft = Math.max(balance.monthly.total - balance.monthly.used, 0)
  return monthlyLeft + balance.welcome.remaining
}
