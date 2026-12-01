import { CreateModeModal } from '@/components/CreateModeModal'
import { Toast } from '@/components/ui'
import type { CreateSource } from '@/domain/types'
import type { FlowConfig } from '@/lib/experiment/flows'
import { CreateHome } from './CreateHome'
import { GeneratingScreen } from './GeneratingScreen'
import { PhotoStepModal } from './PhotoStepModal'
import { useAutoCreate } from './useAutoCreate'

interface AutoCreateFlowProps {
  config: FlowConfig
  source: CreateSource
  stepDurationMs: number
  onGenerated: () => void
}

export function AutoCreateFlow({ config, source, stepDurationMs, onGenerated }: AutoCreateFlowProps) {
  const flow = useAutoCreate({ config, sourceDomain: source.domain, onGenerated })

  if (flow.stage === 'generating') {
    return (
      <GeneratingScreen
        source={source}
        photoStep={config.photoStep}
        stepDurationMs={stepDurationMs}
        onComplete={flow.completeGeneration}
      />
    )
  }

  return (
    <>
      <CreateHome source={source} onSubmit={flow.submit} />
      <CreateModeModal
        open={flow.stage === 'choosing_mode'}
        manualHint="대본·디자인을 직접 골라요"
        footnote={`이번에 약 ${source.estimatedCredits}크레딧 · 최대 ${source.maxCredits} · 완성될 때 차감`}
        onClose={flow.dismissMode}
        onSelect={flow.selectMode}
      />
      <PhotoStepModal
        open={flow.stage === 'photo_step'}
        source={source}
        onClose={flow.dismissPhotoStep}
        onContinue={flow.continueFromPhotoStep}
      />
      <Toast message={flow.toastMessage} />
    </>
  )
}
