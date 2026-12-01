import type { PlanId, UpsellReason } from '@/domain/types'
import type { Arm } from '@/lib/experiment/arms'
import type { Flow } from '@/lib/experiment/flows'
import type { Delegation, ManualFlow } from '@/lib/experiment/manual'

/** 업셀 버튼이 놓인 위치. 어느 지점이 요금제 진입을 만들었는지 구분한다. */
export type UpsellPlacement = 'peek' | 'compare' | 'download_choice'

export type CreateMode = 'auto' | 'manual'

/** 옵션 창에서 누른 시작 버튼. 대조군에는 '분석 시작'과 '이대로 만들기'가 함께 있다. */
export type StartTrigger = 'analyze' | 'make_now'

/** 추적 이벤트 목록. 이름과 속성을 타입으로 고정해 오타나 누락을 막는다. */
export type AnalyticsEvent =
  // 자유 주제: 만들기 흐름
  | { name: 'create_submitted'; sourceDomain: string }
  | { name: 'create_mode_selected'; mode: CreateMode }
  | { name: 'create_mode_dismissed' }
  | { name: 'photo_step_shown' }
  | { name: 'photo_step_dismissed' }
  | { name: 'generation_started'; mode: CreateMode; msSinceSubmit: number }
  | { name: 'generation_completed'; msSinceSubmit: number }
  // 자유 주제 2순위: 직접 편집 옵션 창
  | { name: 'manual_options_shown' }
  | { name: 'manual_options_details_toggled'; expanded: boolean }
  | { name: 'manual_options_dismissed' }
  | {
      name: 'analysis_started'
      delegation: Delegation
      trigger: StartTrigger
      msSinceShown: number
    }
  // 지정 주제: 완성 화면 업셀
  | { name: 'result_viewed'; videoId: string }
  | { name: 'channel_modal_shown' }
  | { name: 'channel_modal_dismissed' }
  | { name: 'watermark_peek_toggled'; visible: boolean }
  | { name: 'watermark_compare_viewed' }
  | { name: 'download_clicked' }
  | { name: 'download_choice_selected'; choice: 'keep_watermark' | 'remove_watermark' }
  | { name: 'download_completed'; watermark: boolean }
  | { name: 'rating_submitted'; score: number }
  | { name: 'refine_clicked'; action: string }
  | { name: 'upsell_cta_clicked'; placement: UpsellPlacement }
  | { name: 'billing_entered'; reason: UpsellReason; recommendedPlan: PlanId }
  | { name: 'plan_selected'; plan: PlanId }
  | { name: 'subscribe_clicked'; plan: PlanId }

/** 모든 이벤트에 붙는 실험 배정 정보 */
export interface ExperimentContext {
  arm: Arm
  flow: Flow
  manual: ManualFlow
}

export type TrackedEvent = AnalyticsEvent & ExperimentContext & { at: number }
