import type { ReactNode } from 'react'
import { Badge, Button, Modal } from '@/components/ui'
import type { CreateMode } from '@/lib/analytics'

interface CreateModeModalProps {
  open: boolean
  /** '직접 편집' 아래 설명. 기사는 대본, 영상은 구간을 고른다. */
  manualHint: string
  /** 크레딧과 차감 시점 안내. 기사는 완성될 때, 영상은 분석할 때 차감된다. */
  footnote: ReactNode
  onClose: () => void
  onSelect: (mode: CreateMode) => void
}

const OPTION_CLASS = 'h-auto flex-col items-start gap-0.5 py-3 text-left'

/** 링크를 넣고 만들기를 누르면 뜨는 방식 선택 창. 기사·영상 흐름이 함께 쓴다. */
export function CreateModeModal({ open, manualHint, footnote, onClose, onSelect }: CreateModeModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="어떻게 만들까요?">
      <div className="space-y-3">
        <Button size="lg" block className={OPTION_CLASS} onClick={() => onSelect('auto')}>
          <span className="flex items-center gap-2">
            자동 완성 <Badge tone="brandSoft">추천</Badge>
          </span>
          <span className="text-xs font-medium opacity-90">알아서 끝까지 만들어요</span>
        </Button>
        <Button
          intent="secondary"
          size="lg"
          block
          className={OPTION_CLASS}
          onClick={() => onSelect('manual')}
        >
          <span>직접 편집</span>
          <span className="text-xs font-medium text-ink-muted">{manualHint}</span>
        </Button>
      </div>
      <p className="mt-4 text-center text-xs text-ink-subtle">{footnote}</p>
    </Modal>
  )
}
