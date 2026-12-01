import type { PlanStrategy } from '@/domain/plans'
import type { ExperimentDefinition } from './experiment'

/** 지정 주제: 완성 화면 업셀 실험 */
export const ARMS = ['control', 'compare_featured', 'compare_cheapest'] as const
export type Arm = (typeof ARMS)[number]

export const UPSELL_EXPERIMENT: ExperimentDefinition<Arm> = {
  key: 'upsell',
  param: 'arm',
  variants: ARMS,
  labels: {
    control: 'A · 현재 쇼더스 (대조군)',
    compare_featured: 'B · 워터마크 비교 + 추천 플랜',
    compare_cheapest: 'C · 워터마크 비교 + 최저가 플랜',
  },
}

/** 변형별 동작 차이. 컴포넌트는 변형 이름이 아니라 이 설정만 props로 받는다. */
export interface ArmConfig {
  /** H1: 완성 화면에 워터마크 비교를 기본으로 노출 */
  watermarkCompare: boolean
  /** H1: PC 저장 시 워터마크 포함/제거를 고르게 함 */
  downloadChoice: boolean
  /** H2: 업셀 순간에 추천할 플랜을 고르는 방식 */
  planStrategy: PlanStrategy
  /** H3: 요금제의 '월 N편'을 무엇 기준으로 계산할지 */
  volumeBasis: 'reference' | 'this_video'
}

export const ARM_CONFIG: Record<Arm, ArmConfig> = {
  control: {
    watermarkCompare: false,
    downloadChoice: false,
    planStrategy: 'featured',
    volumeBasis: 'reference',
  },
  compare_featured: {
    watermarkCompare: true,
    downloadChoice: true,
    planStrategy: 'featured',
    volumeBasis: 'this_video',
  },
  compare_cheapest: {
    watermarkCompare: true,
    downloadChoice: true,
    planStrategy: 'cheapest_for_need',
    volumeBasis: 'this_video',
  },
}
