import { Badge, Button, Modal } from '@/components/ui'

const CHANNELS = ['YouTube', 'TikTok', 'Instagram'] as const

/** 현재 쇼더스의 완성 직후 채널 연결 모달. 모든 변형에서 그대로 유지한다. */
export function ChannelConnectModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="이 영상, 여기서 바로 채널에 올려 보세요"
      footer={
        <>
          <Button intent="secondary" onClick={onClose}>
            나중에
          </Button>
          <Button onClick={onClose}>채널 연결하고 올리기</Button>
        </>
      }
    >
      <div className="mb-3 flex gap-2">
        {CHANNELS.map((channel) => (
          <Badge key={channel}>{channel}</Badge>
        ))}
      </div>
      <p className="text-sm leading-relaxed text-ink-muted">
        채널을 연결하면 여기서 바로 발행할 수 있어요. 한 번 연결해 두면 다음 영상부터는 버튼 하나로
        올라가요.
      </p>
    </Modal>
  )
}
