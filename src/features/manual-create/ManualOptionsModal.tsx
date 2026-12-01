import { useState } from 'react'
import { Button, Card, Modal, RadioCard, SegmentedControl } from '@/components/ui'
import type { StartTrigger } from '@/lib/analytics'
import type { Delegation, ManualFlowConfig } from '@/lib/experiment/manual'
import { cn } from '@/utils/cn'
import {
  ASPECT_RATIOS,
  DELEGATIONS,
  FONTS,
  SUBTITLE_MODES,
  TEMPLATE_FONT,
  TITLE_STRENGTHS,
  type AspectRatio,
  type SubtitleMode,
  type TitleStrength,
} from './options'

interface ManualOptionsModalProps {
  config: ManualFlowConfig
  analysisCredits: number
  creditsAfter: number
  onClose: () => void
  onToggleDetails: (expanded: boolean) => void
  onStart: (delegation: Delegation, trigger: StartTrigger) => void
}

/**
 * '직접 편집'을 고른 뒤 뜨는 옵션 창.
 * 대조군은 쇼더스처럼 "자동으로 만들기" 제목에 '끝까지 자동'이 기본이고 세부 설정이 모두 펼쳐져 있다.
 */
export function ManualOptionsModal({
  config,
  analysisCredits,
  creditsAfter,
  onClose,
  onToggleDetails,
  onStart,
}: ManualOptionsModalProps) {
  const [delegation, setDelegation] = useState<Delegation>(config.defaultDelegation)
  const [detailsOpen, setDetailsOpen] = useState(!config.collapseDetails)
  const [ratio, setRatio] = useState<AspectRatio>('9:16_padded')
  const [subtitle, setSubtitle] = useState<SubtitleMode>('auto')
  const [titleStrength, setTitleStrength] = useState<TitleStrength>('normal')
  const [commentOverlay, setCommentOverlay] = useState(false)
  const [font, setFont] = useState(TEMPLATE_FONT)

  const toggleDetails = () => {
    setDetailsOpen(!detailsOpen)
    onToggleDetails(!detailsOpen)
  }

  const ratioOption = ASPECT_RATIOS.find((option) => option.value === ratio)
  const subtitleLabel = SUBTITLE_MODES.find((option) => option.value === subtitle)?.label
  const summary = [
    '추천 템플릿',
    `${ratioOption?.label} ${ratioOption?.hint}`,
    `자막 ${subtitleLabel}`,
    font,
  ].join(' · ')

  return (
    <Modal
      open
      onClose={onClose}
      className="max-w-3xl"
      title={config.titleMatchesChoice ? '직접 편집' : '자동으로 만들기'}
      description={
        config.titleMatchesChoice
          ? '구간을 분석한 뒤 후보를 보고 골라서 만들어요.'
          : '구간 분석부터 영상까지 차례로 자동으로 만들어요. 어디까지 맡길지 고르면 확인할 자리에서 멈춰요.'
      }
      footer={
        <>
          <p className="mr-auto self-center text-xs text-ink-muted">
            사용 크레딧 <strong className="text-ink">{analysisCredits}</strong> · 분석 후 남는 크레딧{' '}
            <strong className="text-ink">{creditsAfter}</strong>
          </p>
          <Button intent="secondary" onClick={onClose}>
            취소
          </Button>
          {config.startButtons === 'analyze_and_make' ? (
            <>
              <Button intent="secondary" onClick={() => onStart(delegation, 'analyze')}>
                분석 시작
              </Button>
              <Button onClick={() => onStart(delegation, 'make_now')}>이대로 만들기</Button>
            </>
          ) : (
            <Button onClick={() => onStart(delegation, 'analyze')}>분석 시작</Button>
          )}
        </>
      }
    >
      <div className="max-h-120 space-y-5 overflow-y-auto">
        <section>
          <h3 className="mb-2 text-sm font-semibold">얼마나 맡길까요?</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            {DELEGATIONS.map((option) => (
              <RadioCard
                key={option.value}
                name="delegation"
                value={option.value}
                checked={delegation === option.value}
                onSelect={setDelegation}
              >
                <span className="block text-sm font-semibold">{option.label}</span>
                <span className="mt-0.5 block text-xs text-ink-subtle">{option.steps}</span>
                <span className="mt-1 block text-xs text-ink-muted">{option.description}</span>
              </RadioCard>
            ))}
          </div>
        </section>

        {config.collapseDetails && (
          <button
            type="button"
            aria-expanded={detailsOpen}
            onClick={toggleDetails}
            className="flex w-full items-center justify-between gap-3 rounded-card border border-line px-4 py-3 text-left hover:bg-surface-muted"
          >
            <span className="min-w-0">
              <span className="block text-sm font-semibold">세부 설정</span>
              <span className="block truncate text-xs text-ink-muted">{summary}</span>
            </span>
            <span className="shrink-0 text-xs font-semibold text-brand">
              {detailsOpen ? '접기' : '펼치기'}
            </span>
          </button>
        )}

        {detailsOpen && (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-5">
              <section>
                <h3 className="mb-2 text-sm font-semibold">템플릿</h3>
                <Card padding="sm">
                  <p className="text-sm font-semibold">추천</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    클립마다 어울리는 템플릿과 2줄 제목을 AI가 골라요
                  </p>
                </Card>
              </section>

              <section>
                <h3 className="mb-2 text-sm font-semibold">출력 비율</h3>
                <div className="grid grid-cols-2 gap-2">
                  {ASPECT_RATIOS.map((option) => (
                    <RadioCard
                      key={option.value}
                      name="aspect-ratio"
                      value={option.value}
                      checked={ratio === option.value}
                      onSelect={setRatio}
                      className="p-2.5"
                    >
                      <span className="block text-sm font-semibold">{option.label}</span>
                      <span className="block text-xs text-ink-muted">{option.hint}</span>
                    </RadioCard>
                  ))}
                </div>
              </section>

              <section className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold">자막</h3>
                <SegmentedControl
                  ariaLabel="자막"
                  options={SUBTITLE_MODES}
                  value={subtitle}
                  onChange={setSubtitle}
                />
              </section>

              <section>
                <label className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold">댓글 오버레이</span>
                  <input
                    type="checkbox"
                    checked={commentOverlay}
                    onChange={(event) => setCommentOverlay(event.target.checked)}
                    className="size-4 accent-brand"
                  />
                </label>
                <p className="mt-1 text-xs text-ink-muted">
                  원본 영상의 인기 댓글을 골라 화면 가장자리에 띄워요. 광고·욕설·비난·성적 댓글은
                  제외해요.
                </p>
              </section>

              <section className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold">제목 강도</h3>
                <SegmentedControl
                  ariaLabel="제목 강도"
                  options={TITLE_STRENGTHS}
                  value={titleStrength}
                  onChange={setTitleStrength}
                />
              </section>
            </div>

            <section>
              <h3 className="mb-2 text-sm font-semibold">폰트</h3>
              <ul className="max-h-80 overflow-y-auto rounded-card border border-line">
                {FONTS.map((name) => (
                  <li key={name}>
                    <button
                      type="button"
                      aria-pressed={font === name}
                      onClick={() => setFont(name)}
                      className={cn(
                        'w-full border-b border-line px-3 py-2 text-left text-sm',
                        font === name ? 'font-semibold text-brand' : 'hover:bg-surface-muted',
                      )}
                    >
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </div>
    </Modal>
  )
}
