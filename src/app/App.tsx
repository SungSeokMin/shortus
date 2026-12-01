import { useMemo, useState } from 'react'
import type { UpsellEntry } from '@/domain/types'
import { BillingScreen } from '@/features/plan-recommend'
import { ResultScreen } from '@/features/result-upsell'
import {
  AnalyticsProvider,
  consoleSink,
  createMemorySink,
  createTracker,
} from '@/lib/analytics'
import { ARM_CONFIG, resolveArm, type Arm } from '@/lib/experiment/arms'
import { getVisitorId } from '@/lib/experiment/visitor'
import { CREDIT_BALANCE } from '@/mocks/account'
import { BILLING_POLICY, CREDIT_RULES, PLAN_FEATURE_LABEL, PLANS } from '@/mocks/pricing'
import { GENERATED_VIDEO } from '@/mocks/video'
import { DesignSystemPage } from './DesignSystemPage'
import { ExperimentPanel } from './dev/ExperimentPanel'
import { StudioShell } from './layout/StudioShell'

type Route = { name: 'result' } | { name: 'billing'; entry: UpsellEntry }

export function App() {
  const view = new URLSearchParams(window.location.search).get('view')
  return view === 'ds' ? <DesignSystemPage /> : <Prototype />
}

/**
 * 실험 변형은 여기서 한 번만 결정하고, 화면에는 변형 이름 대신 ArmConfig를 내려준다.
 * 목 데이터도 여기서 주입해, 기능 코드가 데이터 출처를 모르게 한다.
 */
function Prototype() {
  const [arm, setArm] = useState<Arm>(() => resolveArm(window.location.search, getVisitorId()))
  const [route, setRoute] = useState<Route>({ name: 'result' })
  const [memorySink] = useState(() => createMemorySink())
  const track = useMemo(() => createTracker(arm, [consoleSink, memorySink]), [arm, memorySink])
  const config = ARM_CONFIG[arm]

  const changeArm = (next: Arm) => {
    setArm(next)
    setRoute({ name: 'result' })
    const url = new URL(window.location.href)
    url.searchParams.set('arm', next)
    window.history.replaceState(null, '', url)
  }

  return (
    <AnalyticsProvider track={track}>
      <StudioShell
        balance={CREDIT_BALANCE}
        activeNav={route.name === 'billing' ? 'billing' : 'shorts'}
      >
        {/* 요금제에서 돌아와도 완성 화면 상태(닫은 모달 등)가 유지되도록 숨기기만 한다 */}
        <div hidden={route.name !== 'result'}>
          <ResultScreen
            key={arm}
            config={config}
            video={GENERATED_VIDEO}
            plans={PLANS}
            refundDays={BILLING_POLICY.refundDays}
            onEnterBilling={(entry) => setRoute({ name: 'billing', entry })}
          />
        </div>

        {route.name === 'billing' && (
          <BillingScreen
            config={config}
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

      <ExperimentPanel arm={arm} onArmChange={changeArm} sink={memorySink} />
    </AnalyticsProvider>
  )
}
