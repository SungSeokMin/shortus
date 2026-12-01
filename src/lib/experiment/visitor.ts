const STORAGE_KEY = 'shortus-proto:visitor-id'

/** 실험 배정에 쓰는 방문자 ID. 저장소를 쓸 수 없는 환경에서는 매번 새로 만든다. */
export function getVisitorId(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return saved
    const id = crypto.randomUUID()
    localStorage.setItem(STORAGE_KEY, id)
    return id
  } catch {
    return crypto.randomUUID()
  }
}
