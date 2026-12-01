const numberFormatter = new Intl.NumberFormat('ko-KR')

export function formatWon(amount: number): string {
  return `${numberFormatter.format(amount)}원`
}

/** 44 → "0:44" */
export function formatDuration(totalSec: number): string {
  const minutes = Math.floor(totalSec / 60)
  const seconds = totalSec % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

/** "2026-12-07" → "12월 7일". 시간대 변환 없이 날짜 문자열만 읽는다. */
export function formatMonthDay(isoDate: string): string {
  const [, month, day] = isoDate.slice(0, 10).split('-').map(Number)
  return `${month}월 ${day}일`
}

/** 타임스탬프 → "12:16:05" (로캘과 관계없이 같은 형식) */
export function formatClock(timestamp: number): string {
  const date = new Date(timestamp)
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((part) => String(part).padStart(2, '0'))
    .join(':')
}
