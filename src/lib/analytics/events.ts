import type { PlanId, UpsellReason } from '@/domain/types'
import type { Arm } from '@/lib/experiment/arms'

/** 업셀 버튼이 놓인 위치. 어느 지점이 요금제 진입을 만들었는지 구분한다. */
export type UpsellPlacement = 'peek' | 'compare' | 'download_choice'

/** 추적 이벤트 목록. 이름과 속성을 타입으로 고정해 오타나 누락을 막는다. */
export type AnalyticsEvent =
  | { name: 'result_viewed'; videoId: string }
  | { name: 'channel_modal_shown' }
  | { name: 'channel_modal_dismissed' }
  | { name: 'watermark_peek_toggled'; visible: boolean }
  | { name: 'watermark_compare_viewed' }
  | { name: 'download_clicked' }
  | { name: 'download_choice_selected'; choice: 'keep_watermark' | 'remove_watermark' }
  | { name: 'download_completed'; watermark: boolean }
  | { name: 'upsell_cta_clicked'; placement: UpsellPlacement }
  | { name: 'billing_entered'; reason: UpsellReason; recommendedPlan: PlanId }
  | { name: 'plan_selected'; plan: PlanId }
  | { name: 'subscribe_clicked'; plan: PlanId }

export type TrackedEvent = AnalyticsEvent & { arm: Arm; at: number }
