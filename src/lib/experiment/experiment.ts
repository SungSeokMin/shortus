/** 실험 하나의 정의. key는 배정 해시의 소금, param은 QA·데모용 URL 강제 지정 키다. */
export interface ExperimentDefinition<V extends string> {
  key: string
  param: string
  variants: readonly V[]
  labels: Record<V, string>
}

/** FNV-1a 32비트 해시로 문자열을 0..size-1 구간에 고르게 나눈다. */
export function hashToIndex(input: string, size: number): number {
  let hash = 0x811c9dc5
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0) % size
}

export function isVariant<V extends string>(
  experiment: ExperimentDefinition<V>,
  value: unknown,
): value is V {
  return typeof value === 'string' && (experiment.variants as readonly string[]).includes(value)
}

/**
 * 방문자를 변형에 배정한다. 실험 key를 해시에 섞어,
 * 여러 실험의 배정이 서로 엮이지 않게(같은 사람이 늘 같은 조합에 몰리지 않게) 한다.
 */
export function assignVariant<V extends string>(
  experiment: ExperimentDefinition<V>,
  visitorId: string,
): V {
  const index = hashToIndex(`${experiment.key}:${visitorId}`, experiment.variants.length)
  return experiment.variants[index]
}

/** URL 강제 지정(?param=)을 우선하고, 없거나 잘못된 값이면 해시 배정을 따른다. */
export function resolveVariant<V extends string>(
  experiment: ExperimentDefinition<V>,
  search: string,
  visitorId: string,
): V {
  const forced = new URLSearchParams(search).get(experiment.param)
  return isVariant(experiment, forced) ? forced : assignVariant(experiment, visitorId)
}
