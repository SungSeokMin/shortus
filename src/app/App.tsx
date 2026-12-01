import { useCallback, useMemo, useState } from 'react'
import { remainingCredits } from '@/domain/credits'
import type { UpsellEntry } from '@/domain/types'
import { AutoCreateFlow } from '@/features/auto-create'
import { ManualCreateFlow } from '@/features/manual-create'
import { BillingScreen } from '@/features/plan-recommend'
import { ResultScreen } from '@/features/result-upsell'
import {
  AnalyticsProvider,
  consoleSink,
  createMemorySink,
  createTracker,
} from '@/lib/analytics'
import { ARM_CONFIG, UPSELL_EXPERIMENT, type Arm } from '@/lib/experiment/arms'
import { resolveVariant } from '@/lib/experiment/experiment'
import { AUTO_CREATE_EXPERIMENT, FLOW_CONFIG, type Flow } from '@/lib/experiment/flows'
import {
  MANUAL_CREATE_EXPERIMENT,
  MANUAL_FLOW_CONFIG,
  type ManualFlow,
} from '@/lib/experiment/manual'
import { getVisitorId } from '@/lib/experiment/visitor'
import { CREDIT_BALANCE } from '@/mocks/account'
import { BILLING_POLICY, CREDIT_RULES, PLAN_FEATURE_LABEL, PLANS } from '@/mocks/pricing'
import { CREATE_SOURCE, GENERATED_VIDEO, VIDEO_SOURCE } from '@/mocks/video'
import { DesignSystemPage } from './DesignSystemPage'
import { ExperimentPanel } from './dev/ExperimentPanel'
import { StudioShell } from './layout/StudioShell'

type Route =
  | { name: 'create' }
  | { name: 'manual' }
  | { name: 'result' }
  | { name: 'billing'; entry: UpsellEntry }

/** 데모에서 생성 단계 하나에 걸리는 시간. 실제 쇼더스는 영상 하나에 1~3분 걸린다. */
const DEMO_STEP_MS = 900

export function App() {
  const view = new URLSearchParams(window.location.search).get('view')
  return view === 'ds' ? <DesignSystemPage /> : <Prototype initialView={view} />
}

/** 현재 쿼리에서 일부 값만 바꾼 링크를 만든다. 실험 강제 지정(?arm=, ?flow=, ?manual=)은 유지된다. */
function linkWith(changes: Record<string, string | null>): string {
  const params = new URLSearchParams(window.location.search)
  for (const [key, value] of Object.entries(changes)) {
    if (value === null) params.delete(key)
    else params.set(key, value)
  }
  const query = params.toString()
  return query ? `?${query}` : '?'
}

function replaceQuery(key: string, value: string) {
  const url = new URL(window.location.href)
  url.searchParams.set(key, value)
  window.history.replaceState(null, '', url)
}

/**
 * 실험 변형은 여기서 한 번만 결정하고, 화면에는 변형 이름 대신 설정(ArmConfig, FlowConfig, ManualFlowConfig)을 내려준다.
 * 목 데이터도 여기서 주입해, 기능 코드가 데이터 출처를 모르게 한다.
 */
function Prototype({ initialView }: { initialView: string | null }) {
  const [visitorId] = useState(getVisitorId)
  const [arm, setArm] = useState<Arm>(() =>
    resolveVariant(UPSELL_EXPERIMENT, window.location.search, visitorId),
  )
  const [flow, setFlow] = useState<Flow>(() =>
    resolveVariant(AUTO_CREATE_EXPERIMENT, window.location.search, visitorId),
  )
  const [manual, setManual] = useState<ManualFlow>(() =>
    resolveVariant(MANUAL_CREATE_EXPERIMENT, window.location.search, visitorId),
  )
  const [route, setRoute] = useState<Route>(() => {
    if (initialView === 'create') return { name: 'create' }
    if (initialView === 'manual') return { name: 'manual' }
    return { name: 'result' }
  })
  // 완성 화면은 한 번 열린 뒤에는 숨기기만 해서, 요금제에서 돌아와도 상태(닫은 모달 등)가 유지된다
  const [resultOpened, setResultOpened] = useState(route.name === 'result')
  const [memorySink] = useState(() => createMemorySink())
  const track = useMemo(
    () => createTracker({ arm, flow, manual }, [consoleSink, memorySink]),
    [arm, flow, manual, memorySink],
  )

  const showResult = useCallback(() => {
    setResultOpened(true)
    setRoute({ name: 'result' })
  }, [])

  const changeArm = (next: Arm) => {
    setArm(next)
    replaceQuery(UPSELL_EXPERIMENT.param, next)
    showResult()
  }

  const changeFlow = (next: Flow) => {
    setFlow(next)
    replaceQuery(AUTO_CREATE_EXPERIMENT.param, next)
    setResultOpened(false)
    setRoute({ name: 'create' })
  }

  const changeManual = (next: ManualFlow) => {
    setManual(next)
    replaceQuery(MANUAL_CREATE_EXPERIMENT.param, next)
    setResultOpened(false)
    setRoute({ name: 'manual' })
  }

  return (
    <AnalyticsProvider track={track}>
      <StudioShell
        balance={CREDIT_BALANCE}
        activeNav={route.name === 'billing' ? 'billing' : 'shorts'}
      >
        {route.name === 'create' && (
          <AutoCreateFlow
            key={flow}
            config={FLOW_CONFIG[flow]}
            source={CREATE_SOURCE}
            stepDurationMs={DEMO_STEP_MS}
            onGenerated={showResult}
          />
        )}

        {route.name === 'manual' && (
          <ManualCreateFlow
            key={manual}
            config={MANUAL_FLOW_CONFIG[manual]}
            source={VIDEO_SOURCE}
            availableCredits={remainingCredits(CREDIT_BALANCE)}
          />
        )}

        {resultOpened && (
          <div hidden={route.name !== 'result'}>
            <ResultScreen
              key={arm}
              config={ARM_CONFIG[arm]}
              video={GENERATED_VIDEO}
              plans={PLANS}
              refundDays={BILLING_POLICY.refundDays}
              onEnterBilling={(entry) => setRoute({ name: 'billing', entry })}
            />
          </div>
        )}

        {route.name === 'billing' && (
          <BillingScreen
            config={ARM_CONFIG[arm]}
            entry={route.entry}
            video={GENERATED_VIDEO}
            plans={PLANS}
            currentPlan="free"
            creditRules={CREDIT_RULES}
            policy={BILLING_POLICY}
            featureLabels={PLAN_FEATURE_LABEL}
            onBack={() => setRoute({ name: 'result' })}
          />
        )}
      </StudioShell>

      <ExperimentPanel
        flow={{
          title: '자유 주제 · 만들기 흐름',
          experiment: AUTO_CREATE_EXPERIMENT,
          value: flow,
          onChange: changeFlow,
        }}
        manual={{
          title: '자유 주제 2순위 · 직접 편집 옵션 창',
          experiment: MANUAL_CREATE_EXPERIMENT,
          value: manual,
          onChange: changeManual,
        }}
        upsell={{
          title: '지정 주제 · 완성 화면 업셀',
          experiment: UPSELL_EXPERIMENT,
          value: arm,
          onChange: changeArm,
        }}
        links={[
          { label: '만들기부터 시작', href: linkWith({ view: 'create' }) },
          { label: '직접 편집부터 시작', href: linkWith({ view: 'manual' }) },
          { label: '완성 화면부터', href: linkWith({ view: null }) },
          { label: '디자인 시스템', href: linkWith({ view: 'ds' }) },
        ]}
        sink={memorySink}
      />
    </AnalyticsProvider>
  )
}
