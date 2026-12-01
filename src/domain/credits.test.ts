import { describe, expect, it } from 'vitest'
import { estimateShortsCredits, monthlyVideoCount, remainingCredits } from './credits'

const rules = { referenceSeconds: 30, creditsPerReference: 6 }

describe('estimateShortsCredits', () => {
  it('30초 쇼츠는 기준 단가인 6크레딧', () => {
    expect(estimateShortsCredits(30, rules)).toBe(6)
  })

  it('44초 쇼츠는 9크레딧으로 올림한다 (실제 쇼더스 차감과 일치)', () => {
    expect(estimateShortsCredits(44, rules)).toBe(9)
  })

  it('35초처럼 나누어떨어지는 길이는 오차 없이 7크레딧', () => {
    expect(estimateShortsCredits(35, rules)).toBe(7)
  })

  it('길이가 0 이하면 0크레딧', () => {
    expect(estimateShortsCredits(0, rules)).toBe(0)
  })
})

describe('monthlyVideoCount', () => {
  const pro = { monthlyCredits: 250 }

  it('Pro 250크레딧은 30초(6크레딧) 기준 41편', () => {
    expect(monthlyVideoCount(pro, 6)).toBe(41)
  })

  it('같은 Pro라도 44초(9크레딧) 기준이면 27편', () => {
    expect(monthlyVideoCount(pro, 9)).toBe(27)
  })

  it('편당 크레딧이 0이면 0편', () => {
    expect(monthlyVideoCount(pro, 0)).toBe(0)
  })
})

describe('remainingCredits', () => {
  it('월 크레딧 잔여분과 가입 환영 크레딧을 합산한다', () => {
    const balance = {
      monthly: { used: 0, total: 50, resetsAt: '2027-01-01' },
      welcome: { remaining: 91, expiresAt: '2026-12-07' },
    }
    expect(remainingCredits(balance)).toBe(141)
  })
})
