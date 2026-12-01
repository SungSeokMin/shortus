import { useState, type ReactNode } from 'react'
import { VideoPreview } from '@/components/VideoPreview'
import { Badge, Button, Card, Modal, RadioCard, SegmentedControl } from '@/components/ui'
import { GENERATED_VIDEO } from '@/mocks/video'

/** Tailwind는 정적 문자열만 클래스로 만들기 때문에 클래스 전체를 그대로 적는다. */
const COLOR_TOKENS = [
  { name: 'brand', className: 'bg-brand' },
  { name: 'brand-strong', className: 'bg-brand-strong' },
  { name: 'brand-soft', className: 'bg-brand-soft' },
  { name: 'ink', className: 'bg-ink' },
  { name: 'ink-muted', className: 'bg-ink-muted' },
  { name: 'ink-subtle', className: 'bg-ink-subtle' },
  { name: 'surface', className: 'bg-surface' },
  { name: 'surface-muted', className: 'bg-surface-muted' },
  { name: 'line', className: 'bg-line' },
  { name: 'sidebar', className: 'bg-sidebar' },
  { name: 'success', className: 'bg-success' },
  { name: 'highlight', className: 'bg-highlight' },
] as const

type Demo = 'a' | 'b' | 'c'

/** Storybook 대신 쓰는 컴포넌트 카탈로그 (?view=ds) */
export function DesignSystemPage() {
  const [segment, setSegment] = useState<Demo>('a')
  const [radio, setRadio] = useState<Demo>('a')
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-8 py-10">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">디자인 시스템</h1>
        <a href="?" className="text-sm font-semibold text-brand">
          ← 프로토타입으로
        </a>
      </header>

      <Section title="색상 토큰">
        <div className="grid grid-cols-4 gap-3">
          {COLOR_TOKENS.map((token) => (
            <div key={token.name} className="space-y-1.5">
              <div className={`h-12 rounded-lg border border-line ${token.className}`} />
              <p className="font-mono text-xs text-ink-muted">{token.name}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Button">
        <div className="flex flex-wrap items-center gap-2">
          <Button>Primary</Button>
          <Button intent="secondary">Secondary</Button>
          <Button intent="ghost">Ghost</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Badge">
        <div className="flex flex-wrap gap-2">
          <Badge tone="brand">추천</Badge>
          <Badge tone="brandSoft">첫 달 2배</Badge>
          <Badge>현재 플랜</Badge>
          <Badge tone="success">환불 보장</Badge>
          <Badge size="md">Medium</Badge>
        </div>
      </Section>

      <Section title="Card · RadioCard · SegmentedControl">
        <div className="grid grid-cols-2 gap-4">
          <Card>기본 카드</Card>
          <Card tone="highlight">강조 카드</Card>
          <div className="space-y-2">
            {(['a', 'b'] as const).map((value) => (
              <RadioCard
                key={value}
                name="demo"
                value={value}
                checked={radio === value}
                onSelect={setRadio}
              >
                선택지 {value.toUpperCase()}
              </RadioCard>
            ))}
          </div>
          <SegmentedControl
            ariaLabel="예시"
            value={segment}
            onChange={setSegment}
            options={[
              { value: 'a', label: '하나' },
              { value: 'b', label: '둘' },
              { value: 'c', label: '셋' },
            ]}
          />
        </div>
      </Section>

      <Section title="Modal">
        <Button intent="secondary" onClick={() => setModalOpen(true)}>
          모달 열기
        </Button>
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="모달 제목"
          description="설명 문구"
          footer={<Button onClick={() => setModalOpen(false)}>확인</Button>}
        >
          <p className="text-sm text-ink-muted">본문 영역</p>
        </Modal>
      </Section>

      <Section title="VideoPreview (도메인 공용)">
        <div className="flex items-end gap-6">
          <VideoPreview video={GENERATED_VIDEO} watermark />
          <VideoPreview video={GENERATED_VIDEO} watermark={false} size="sm" />
        </div>
      </Section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-ink-muted">{title}</h2>
      {children}
    </section>
  )
}
