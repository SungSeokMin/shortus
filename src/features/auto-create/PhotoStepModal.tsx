import { Button, Modal } from '@/components/ui'
import type { CreateSource } from '@/domain/types'
import { cn } from '@/utils/cn'

interface PhotoStepModalProps {
  open: boolean
  source: CreateSource
  onClose: () => void
  onContinue: () => void
}

/** 대조군: 현재 쇼더스처럼 '자동 완성'을 고른 뒤에 사진 보강을 한 번 더 묻는다. */
export function PhotoStepModal({ open, source, onClose, onContinue }: PhotoStepModalProps) {
  const missing = Math.max(source.recommendedMediaCount - source.importedMediaCount, 0)
  const slots = Array.from({ length: source.recommendedMediaCount }, (_, index) => index)
  const filledRatio = source.importedMediaCount / source.recommendedMediaCount

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="사진·영상을 더 넣어 볼까요?"
      description="넣은 사진·영상이 장면 배경으로 들어가요."
      footer={
        <Button block onClick={onContinue}>
          이대로 만들기
        </Button>
      }
    >
      <p className="text-sm font-semibold">{source.importedMediaCount}장</p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-muted">
        <div className="h-full bg-brand" style={{ width: `${filledRatio * 100}%` }} />
      </div>
      <p className="mt-1.5 text-xs text-ink-muted">{missing}장 더 넣으면 꽉 차요</p>

      <ul className="mt-4 grid grid-cols-4 gap-2">
        {slots.map((index) => {
          const filled = index < source.importedMediaCount
          return (
            <li
              key={index}
              className={cn(
                'flex aspect-square items-center justify-center rounded-lg text-lg',
                filled
                  ? 'bg-linear-to-br from-media-from to-media-to text-xs font-semibold text-white'
                  : 'border-2 border-dashed border-line text-ink-subtle',
              )}
            >
              {filled ? '기사' : '+'}
            </li>
          )
        })}
      </ul>
    </Modal>
  )
}
