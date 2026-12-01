import { useCallback, useRef, useState } from 'react'
import { useToast } from '@/components/ui'
import { useTrack, type CreateMode } from '@/lib/analytics'
import type { FlowConfig } from '@/lib/experiment/flows'

export type AutoCreateStage = 'home' | 'choosing_mode' | 'photo_step' | 'generating'

interface UseAutoCreateParams {
  config: FlowConfig
  sourceDomain: string
  onGenerated: () => void
}

/** 링크 입력 → 방식 선택 → (대조군만) 사진 단계 → 생성까지의 흐름과 이벤트 기록 */
export function useAutoCreate({ config, sourceDomain, onGenerated }: UseAutoCreateParams) {
  const track = useTrack()
  const toast = useToast()
  const [stage, setStage] = useState<AutoCreateStage>('home')
  const submittedAt = useRef(0)

  const elapsed = () => Math.round(performance.now() - submittedAt.current)

  const startGeneration = (mode: CreateMode) => {
    track({ name: 'generation_started', mode, msSinceSubmit: elapsed() })
    setStage('generating')
  }

  const submit = () => {
    submittedAt.current = performance.now()
    track({ name: 'create_submitted', sourceDomain })
    setStage('choosing_mode')
  }

  const selectMode = (mode: CreateMode) => {
    track({ name: 'create_mode_selected', mode })
    if (mode === 'manual') {
      setStage('home')
      toast.show('직접 편집 화면은 프로토타입 범위 밖이에요')
      return
    }
    if (config.photoStep === 'before_generation') {
      track({ name: 'photo_step_shown' })
      setStage('photo_step')
      return
    }
    startGeneration('auto')
  }

  const dismissMode = useCallback(() => {
    track({ name: 'create_mode_dismissed' })
    setStage('home')
  }, [track])

  const dismissPhotoStep = useCallback(() => {
    track({ name: 'photo_step_dismissed' })
    setStage('home')
  }, [track])

  const completeGeneration = useCallback(() => {
    track({
      name: 'generation_completed',
      msSinceSubmit: Math.round(performance.now() - submittedAt.current),
    })
    onGenerated()
  }, [track, onGenerated])

  return {
    stage,
    toastMessage: toast.message,
    submit,
    selectMode,
    dismissMode,
    dismissPhotoStep,
    continueFromPhotoStep: () => startGeneration('auto'),
    completeGeneration,
  }
}
