import { describe, expect, it } from 'vitest'
import { ARMS, assignArm, resolveArm, type Arm } from './arms'

describe('resolveArm', () => {
  it('URL에 유효한 arm이 있으면 그 값을 쓴다', () => {
    expect(resolveArm('?arm=compare_cheapest', 'visitor-1')).toBe('compare_cheapest')
  })

  it('URL 값이 유효하지 않으면 해시 배정을 따른다', () => {
    expect(resolveArm('?arm=unknown', 'visitor-1')).toBe(assignArm('visitor-1'))
  })
})

describe('assignArm', () => {
  it('같은 방문자는 항상 같은 변형을 받는다', () => {
    expect(assignArm('same-visitor')).toBe(assignArm('same-visitor'))
  })

  it('방문자가 많으면 세 변형에 고르게 나뉜다', () => {
    const counts = Object.fromEntries(ARMS.map((arm) => [arm, 0])) as Record<Arm, number>
    const total = 3000
    for (let i = 0; i < total; i += 1) counts[assignArm(`visitor-${i}`)] += 1

    for (const arm of ARMS) {
      expect(counts[arm] / total).toBeGreaterThan(0.28)
      expect(counts[arm] / total).toBeLessThan(0.39)
    }
  })
})
