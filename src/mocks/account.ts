import type { CreditBalance } from '@/domain/types'

/** 첫 쇼츠를 만든 직후의 무료 사용자 크레딧 상태 */
export const CREDIT_BALANCE: CreditBalance = {
  monthly: { used: 0, total: 50, resetsAt: '2027-01-01' },
  welcome: { remaining: 91, expiresAt: '2026-12-07' },
}
