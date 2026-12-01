import { useCallback, useRef, useState } from 'react'
import { useToast } from '@/components/ui'
import { useTrack, type CreateMode, type StartTrigger } from '@/lib/analytics'
import type { Delegation } from '@/lib/experiment/manual'

export type ManualCreateState =
  | { stage: 'home' | 'choosing_mode' | 'options' }
  | { stage: 'analyzing'; delegation: Delegation }

/** 영상 링크 입력 → 방식 선택 → '직접 편집' 옵션 창 → 분석 시작까지의 흐름과 이벤트 기록 */
export function useManualCreate({ sourceDomain }: { sourceDomain: string }) {
  const track = useTrack()
  const toast = useToast()
  const [state, setState] = useState<ManualCreateState>({ stage: 'home' })
  const optionsShownAt = useRef(0)

  const submit = () => {
    track({ name: 'create_submitted', sourceDomain })
    setState({ stage: 'choosing_mode' })
  }

  const selectMode = (mode: CreateMode) => {
    track({ name: 'create_mode_selected', mode })
    if (mode === 'auto') {
      setState({ stage: 'home' })
      toast.show('자동 완성은 "만들기부터 시작"에서 확인할 수 있어요')
      return
    }
    optionsShownAt.current = performance.now()
    track({ name: 'manual_options_shown' })
    setState({ stage: 'options' })
  }

  const dismissMode = useCallback(() => {
    track({ name: 'create_mode_dismissed' })
    setState({ stage: 'home' })
  }, [track])

  const dismissOptions = useCallback(() => {
    track({ name: 'manual_options_dismissed' })
    setState({ stage: 'home' })
  }, [track])

  const toggleDetails = (expanded: boolean) => {
    track({ name: 'manual_options_details_toggled', expanded })
  }

  const startAnalysis = (delegation: Delegation, trigger: StartTrigger) => {
    track({
      name: 'analysis_started',
      delegation,
      trigger,
      msSinceShown: Math.round(performance.now() - optionsShownAt.current),
    })
    setState({ stage: 'analyzing', delegation })
  }

  return {
    state,
    toastMessage: toast.message,
    submit,
    selectMode,
    dismissMode,
    dismissOptions,
    toggleDetails,
    startAnalysis,
    restart: () => setState({ stage: 'home' }),
  }
}
