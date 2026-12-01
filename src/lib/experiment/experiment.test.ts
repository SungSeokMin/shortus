import { describe, expect, it } from 'vitest'
import { ARMS, UPSELL_EXPERIMENT, type Arm } from './arms'
import { assignVariant, resolveVariant } from './experiment'
import { AUTO_CREATE_EXPERIMENT } from './flows'
import { MANUAL_CREATE_EXPERIMENT } from './manual'

describe('resolveVariant', () => {
  it('URL에 유효한 값이 있으면 그 변형을 쓴다', () => {
    expect(resolveVariant(UPSELL_EXPERIMENT, '?arm=compare_cheapest', 'visitor-1')).toBe(
      'compare_cheapest',
    )
  })

  it('URL 값이 유효하지 않으면 해시 배정을 따른다', () => {
    expect(resolveVariant(UPSELL_EXPERIMENT, '?arm=unknown', 'visitor-1')).toBe(
      assignVariant(UPSELL_EXPERIMENT, 'visitor-1'),
    )
  })

  it('실험마다 자기 파라미터만 읽는다', () => {
    expect(resolveVariant(AUTO_CREATE_EXPERIMENT, '?arm=control&flow=skip_photo_step', 'v')).toBe(
      'skip_photo_step',
    )
  })
})

describe('assignVariant', () => {
  it('같은 방문자는 항상 같은 변형을 받는다', () => {
    expect(assignVariant(UPSELL_EXPERIMENT, 'same')).toBe(assignVariant(UPSELL_EXPERIMENT, 'same'))
  })

  it('방문자가 많으면 변형에 고르게 나뉜다', () => {
    const counts = Object.fromEntries(ARMS.map((arm) => [arm, 0])) as Record<Arm, number>
    const total = 3000
    for (let i = 0; i < total; i += 1) counts[assignVariant(UPSELL_EXPERIMENT, `visitor-${i}`)] += 1

    for (const arm of ARMS) {
      expect(counts[arm] / total).toBeGreaterThan(0.28)
      expect(counts[arm] / total).toBeLessThan(0.39)
    }
  })

  it('두 실험의 배정은 서로 엮이지 않는다', () => {
    // 업셀 대조군에 배정된 사람들이 흐름 실험에서는 양쪽에 고르게 나뉘어야 한다
    let controlInUpsell = 0
    let skipAmongThem = 0
    for (let i = 0; i < 6000; i += 1) {
      const id = `visitor-${i}`
      if (assignVariant(UPSELL_EXPERIMENT, id) !== 'control') continue
      controlInUpsell += 1
      if (assignVariant(AUTO_CREATE_EXPERIMENT, id) === 'skip_photo_step') skipAmongThem += 1
    }
    const ratio = skipAmongThem / controlInUpsell
    expect(ratio).toBeGreaterThan(0.42)
    expect(ratio).toBeLessThan(0.58)
  })

  it('만들기 흐름의 두 실험(자동 완성, 직접 편집)도 서로 엮이지 않는다', () => {
    let controlInAuto = 0
    let confirmAmongThem = 0
    for (let i = 0; i < 6000; i += 1) {
      const id = `visitor-${i}`
      if (assignVariant(AUTO_CREATE_EXPERIMENT, id) !== 'control') continue
      controlInAuto += 1
      if (assignVariant(MANUAL_CREATE_EXPERIMENT, id) === 'confirm_first') confirmAmongThem += 1
    }
    const ratio = confirmAmongThem / controlInAuto
    expect(ratio).toBeGreaterThan(0.42)
    expect(ratio).toBeLessThan(0.58)
  })
})
