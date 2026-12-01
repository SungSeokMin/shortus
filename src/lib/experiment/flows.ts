import type { ExperimentDefinition } from './experiment'

/** 자유 주제: '자동 완성' 흐름 실험 */
export const FLOWS = ['control', 'skip_photo_step'] as const
export type Flow = (typeof FLOWS)[number]

export const AUTO_CREATE_EXPERIMENT: ExperimentDefinition<Flow> = {
  key: 'auto_create',
  param: 'flow',
  variants: FLOWS,
  labels: {
    control: 'A · 생성 전 사진 추가 단계 (대조군)',
    skip_photo_step: 'B · 바로 생성, 사진은 완성 후 다듬기로',
  },
}

export interface FlowConfig {
  /** 사진·영상 보강을 생성 전에 물을지, 완성 후 다듬기로 미룰지 */
  photoStep: 'before_generation' | 'after_result'
}

export const FLOW_CONFIG: Record<Flow, FlowConfig> = {
  control: { photoStep: 'before_generation' },
  skip_photo_step: { photoStep: 'after_result' },
}
