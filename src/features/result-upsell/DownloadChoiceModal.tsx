import { Button, Modal } from '@/components/ui'
import type { Plan } from '@/domain/types'
import { formatWon } from '@/utils/format'

interface DownloadChoiceModalProps {
  open: boolean
  plan: Plan
  refundDays: number
  onClose: () => void
  onKeepWatermark: () => void
  onRemoveWatermark: () => void
}

/** H1: 저장하려는 순간 워터마크 포함/제거를 고르게 한다. 무료 저장 경로는 그대로 남긴다. */
export function DownloadChoiceModal({
  open,
  plan,
  refundDays,
  onClose,
  onKeepWatermark,
  onRemoveWatermark,
}: DownloadChoiceModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="어떻게 받을까요?" description="방금 만든 영상을 PC에 저장해요.">
      <div className="space-y-3">
        <Button
          size="lg"
          block
          onClick={onRemoveWatermark}
          className="h-auto flex-col items-start gap-0.5 py-3 text-left"
        >
          <span>워터마크 없이 받기</span>
          <span className="text-xs font-medium opacity-90">
            {plan.name} 월 {formatWon(plan.monthlyPrice)}부터 · 결제 후 {refundDays / 7}주 안에 전액 환불
          </span>
        </Button>
        <Button
          intent="secondary"
          size="lg"
          block
          onClick={onKeepWatermark}
          className="h-auto flex-col items-start gap-0.5 py-3 text-left"
        >
          <span>워터마크 포함으로 받기</span>
          <span className="text-xs font-medium text-ink-muted">무료 · 바로 저장</span>
        </Button>
      </div>
    </Modal>
  )
}
