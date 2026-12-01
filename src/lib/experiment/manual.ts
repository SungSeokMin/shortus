import type { ExperimentDefinition } from './experiment'

/** 자유 주제 2순위: '직접 편집'을 고른 뒤 뜨는 옵션 창 실험 */
export const MANUAL_FLOWS = ['control', 'confirm_first'] as const
export type ManualFlow = (typeof MANUAL_FLOWS)[number]

export const MANUAL_CREATE_EXPERIMENT: ExperimentDefinition<ManualFlow> = {
  key: 'manual_create',
  param: 'manual',
  variants: MANUAL_FLOWS,
  labels: {
    control: 'A · "자동으로 만들기" 창, 끝까지 자동 기본 (대조군)',
    confirm_first: 'B · "직접 편집" 창, 만들기 전에 확인 기본 + 세부 설정 접기',
  },
}

/** '얼마나 맡길까요?'의 선택지 */
export type Delegation = 'full_auto' | 'confirm_first'

export interface ManualFlowConfig {
  /** 창 제목을 사용자가 고른 방식('직접 편집')과 맞출지 */
  titleMatchesChoice: boolean
  /** 처음부터 선택돼 있는 '얼마나 맡길까요?' 값 */
  defaultDelegation: Delegation
  /** 템플릿·비율·자막·폰트 같은 세부 설정을 접어 두고 필요할 때 펼치게 할지 */
  collapseDetails: boolean
  /** 시작 버튼을 '분석 시작'과 '이대로 만들기' 둘로 둘지, 하나로 합칠지 */
  startButtons: 'analyze_and_make' | 'single'
}

export const MANUAL_FLOW_CONFIG: Record<ManualFlow, ManualFlowConfig> = {
  control: {
    titleMatchesChoice: false,
    defaultDelegation: 'full_auto',
    collapseDetails: false,
    startButtons: 'analyze_and_make',
  },
  confirm_first: {
    titleMatchesChoice: true,
    defaultDelegation: 'confirm_first',
    collapseDetails: true,
    startButtons: 'single',
  },
}
