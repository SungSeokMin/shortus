import { Button } from '@/components/ui'
import type { CreateSource } from '@/domain/types'

interface CreateHomeProps {
  source: CreateSource
  onSubmit: () => void
}

/** 쇼더스 홈의 링크 입력 영역 재현. 추천 소재를 고른 상태로 시작한다. */
export function CreateHome({ source, onSubmit }: CreateHomeProps) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-8 pt-24 pb-10 text-center">
      <h1 className="text-4xl leading-tight font-extrabold">
        링크 하나면
        <br />
        숏폼이 나와요
      </h1>
      <p className="mt-3 text-sm text-ink-muted">기사·유튜브 링크 하나로 숏폼 제작까지 한 번에</p>

      <form
        className="mt-8 flex w-full items-center gap-2 rounded-full border-2 border-ink bg-surface p-1.5 pl-5"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <label htmlFor="source-url" className="sr-only">
          기사 또는 영상 링크
        </label>
        <input
          id="source-url"
          readOnly
          value={source.url}
          className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none"
        />
        <Button type="submit">만들기 →</Button>
      </form>

      <div className="mt-4 w-full rounded-card border border-line bg-surface p-4 text-left">
        <p className="text-sm font-semibold">{source.title}</p>
        <p className="mt-0.5 text-xs text-ink-muted">
          {source.domain} · 시작하면 이 기사의 본문과 사진을 가져와요
        </p>
      </div>
      <p className="mt-3 text-xs text-ink-subtle">
        기사를 읽고 숏폼으로 만들어요 · 약 {source.estimatedCredits}크레딧 · 최대{' '}
        {source.maxCredits} · 완성될 때 차감
      </p>
    </div>
  )
}
