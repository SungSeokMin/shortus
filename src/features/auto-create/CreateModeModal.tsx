import { Badge, Button, Modal } from '@/components/ui'
import type { CreateSource } from '@/domain/types'
import type { CreateMode } from '@/lib/analytics'

interface CreateModeModalProps {
  open: boolean
  source: CreateSource
  onClose: () => void
  onSelect: (mode: CreateMode) => void
}

const OPTION_CLASS = 'h-auto flex-col items-start gap-0.5 py-3 text-left'

export function CreateModeModal({ open, source, onClose, onSelect }: CreateModeModalProps) {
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
          <span className="text-xs font-medium text-ink-muted">대본·디자인을 직접 골라요</span>
        </Button>
      </div>
      <p className="mt-4 text-center text-xs text-ink-subtle">
        이번에 약 {source.estimatedCredits}크레딧 · 최대 {source.maxCredits} · 완성될 때 차감
      </p>
    </Modal>
  )
}
