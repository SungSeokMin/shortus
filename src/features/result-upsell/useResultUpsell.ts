import { useCallback, useMemo, useState } from 'react'
import { useToast } from '@/components/ui'
import { monthlyVideoCount } from '@/domain/credits'
import { findPlan, recommendPlan } from '@/domain/plans'
import type { GeneratedVideo, Plan, UpsellEntry } from '@/domain/types'
import { useTrack, useTrackOnce, type UpsellPlacement } from '@/lib/analytics'
import type { ArmConfig } from '@/lib/experiment/arms'

interface UseResultUpsellParams {
  config: ArmConfig
  video: GeneratedVideo
  plans: readonly Plan[]
  onEnterBilling: (entry: UpsellEntry) => void
}

/** 완성 화면의 업셀 흐름(모달, 저장, 워터마크 미리보기, 요금제 진입)과 이벤트 기록을 담당한다. */
export function useResultUpsell({ config, video, plans, onEnterBilling }: UseResultUpsellParams) {
  const track = useTrack()
  const toast = useToast()
  const [channelModalOpen, setChannelModalOpen] = useState(true)
  const [downloadChoiceOpen, setDownloadChoiceOpen] = useState(false)
  const [peekVisible, setPeekVisible] = useState(false)

  const upsellPlan = useMemo(
    () =>
      findPlan(
        recommendPlan({ strategy: config.planStrategy, reason: 'remove_watermark', plans }),
        plans,
      ),
    [config.planStrategy, plans],
  )
  const videosPerMonth = monthlyVideoCount(upsellPlan, video.chargedCredits)

  useTrackOnce({ name: 'result_viewed', videoId: video.id })
  useTrackOnce({ name: 'channel_modal_shown' })
  useTrackOnce(config.watermarkCompare ? { name: 'watermark_compare_viewed' } : null)

  const enterBilling = (placement: UpsellPlacement) => {
    const entry: UpsellEntry = { reason: 'remove_watermark', recommendedPlan: upsellPlan.id }
    track({ name: 'upsell_cta_clicked', placement })
    track({ name: 'billing_entered', ...entry })
    onEnterBilling(entry)
  }

  const completeDownload = (watermark: boolean) => {
    setDownloadChoiceOpen(false)
    track({ name: 'download_completed', watermark })
    toast.show(watermark ? '워터마크 포함 영상을 PC에 저장했어요' : '영상을 PC에 저장했어요')
  }

  const requestDownload = () => {
    track({ name: 'download_clicked' })
    if (config.downloadChoice) setDownloadChoiceOpen(true)
    else completeDownload(true)
  }

  const togglePeek = () => {
    const next = !peekVisible
    setPeekVisible(next)
    track({ name: 'watermark_peek_toggled', visible: next })
  }

  const closeChannelModal = useCallback(() => {
    setChannelModalOpen(false)
    track({ name: 'channel_modal_dismissed' })
  }, [track])

  const closeDownloadChoice = useCallback(() => setDownloadChoiceOpen(false), [])

  const rate = (score: number) => track({ name: 'rating_submitted', score })

  const refine = (action: string) => {
    track({ name: 'refine_clicked', action })
    toast.show(`'${action}'은 프로토타입 범위 밖이에요`)
  }

  return {
    upsellPlan,
    videosPerMonth,
    toastMessage: toast.message,
    rate,
    refine,
    requestDownload,
    channelModal: { open: channelModalOpen, close: closeChannelModal },
    peek: {
      visible: peekVisible,
      toggle: togglePeek,
      upgrade: () => enterBilling('peek'),
    },
    compare: {
      removeWatermark: () => enterBilling('compare'),
    },
    downloadChoice: {
      open: downloadChoiceOpen,
      close: closeDownloadChoice,
      keepWatermark: () => {
        track({ name: 'download_choice_selected', choice: 'keep_watermark' })
        completeDownload(true)
      },
      removeWatermark: () => {
        track({ name: 'download_choice_selected', choice: 'remove_watermark' })
        setDownloadChoiceOpen(false)
        enterBilling('download_choice')
      },
    },
  }
}
