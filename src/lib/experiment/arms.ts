import type { PlanStrategy } from '@/domain/plans'

export const ARMS = ['control', 'compare_featured', 'compare_cheapest'] as const
export type Arm = (typeof ARMS)[number]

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

export const ARM_LABEL: Record<Arm, string> = {
  control: 'A · 현재 쇼더스 (대조군)',
  compare_featured: 'B · 워터마크 비교 + 추천 플랜',
  compare_cheapest: 'C · 워터마크 비교 + 최저가 플랜',
}

export function isArm(value: unknown): value is Arm {
  return typeof value === 'string' && (ARMS as readonly string[]).includes(value)
}

/** 방문자 ID를 FNV-1a로 해시해 변형을 배정한다. 같은 방문자는 항상 같은 변형을 본다. */
export function assignArm(visitorId: string): Arm {
  let hash = 0x811c9dc5
  for (let i = 0; i < visitorId.length; i += 1) {
    hash ^= visitorId.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return ARMS[(hash >>> 0) % ARMS.length]
}

/** QA·데모용 URL 지정(?arm=)을 우선하고, 없으면 해시 배정을 따른다. */
export function resolveArm(search: string, visitorId: string): Arm {
  const forced = new URLSearchParams(search).get('arm')
  return isArm(forced) ? forced : assignArm(visitorId)
}
