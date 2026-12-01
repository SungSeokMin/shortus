import { Toast } from '@/components/ui'
import type { CreateSource } from '@/domain/types'
import type { FlowConfig } from '@/lib/experiment/flows'
import { CreateHome } from './CreateHome'
import { CreateModeModal } from './CreateModeModal'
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
        source={source}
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
