import { CreateModeModal } from '@/components/CreateModeModal'
import { Toast } from '@/components/ui'
import type { VideoSource } from '@/domain/types'
import type { ManualFlowConfig } from '@/lib/experiment/manual'
import { AnalyzingScreen } from './AnalyzingScreen'
import { ManualOptionsModal } from './ManualOptionsModal'
import { useManualCreate } from './useManualCreate'
import { VideoHome } from './VideoHome'

interface ManualCreateFlowProps {
  config: ManualFlowConfig
  source: VideoSource
  availableCredits: number
}

export function ManualCreateFlow({ config, source, availableCredits }: ManualCreateFlowProps) {
  const flow = useManualCreate({ sourceDomain: 'youtube.com' })

  if (flow.state.stage === 'analyzing') {
    return (
      <AnalyzingScreen
        source={source}
        delegation={flow.state.delegation}
        onRestart={flow.restart}
      />
    )
  }

  return (
    <>
      <VideoHome source={source} onSubmit={flow.submit} />
      <CreateModeModal
        open={flow.state.stage === 'choosing_mode'}
        manualHint="구간·디자인을 직접 골라요"
        footnote={`이번에 ${source.analysisCredits}크레딧 · 남은 ${availableCredits} · 분석할 때 차감`}
        onClose={flow.dismissMode}
        onSelect={flow.selectMode}
      />
      {flow.state.stage === 'options' && (
        <ManualOptionsModal
          config={config}
          analysisCredits={source.analysisCredits}
          creditsAfter={availableCredits - source.analysisCredits}
          onClose={flow.dismissOptions}
          onToggleDetails={flow.toggleDetails}
          onStart={flow.startAnalysis}
        />
      )}
      <Toast message={flow.toastMessage} />
    </>
  )
}
