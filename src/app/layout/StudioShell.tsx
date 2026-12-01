import type { ReactNode } from 'react'
import { remainingCredits } from '@/domain/credits'
import type { CreditBalance } from '@/domain/types'
import { cn } from '@/utils/cn'
import { formatMonthDay } from '@/utils/format'

export type NavId = 'shorts' | 'billing'

const NAV_ITEMS = [
  { id: 'shorts', label: '내 숏폼' },
  { id: 'cardnews', label: '카드뉴스' },
  { id: 'library', label: '라이브러리' },
  { id: 'channel', label: '채널·발행' },
  { id: 'discover', label: '소재 찾기' },
  { id: 'billing', label: '구독/결제' },
] as const

interface StudioShellProps {
  balance: CreditBalance
  activeNav: NavId
  children: ReactNode
}

/** 쇼더스 스튜디오의 사이드바 레이아웃 재현 */
export function StudioShell({ balance, activeNav, children }: StudioShellProps) {
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col overflow-y-auto bg-sidebar px-4 py-5 text-sidebar-ink">
        <div>
          <p className="text-lg font-extrabold text-white">
            Short<span className="text-brand">Us</span>
          </p>
          <p className="text-xs text-ink-subtle">AI SHORTS STUDIO</p>
        </div>

        <nav aria-label="스튜디오 메뉴" className="mt-6 space-y-1">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.id}
              aria-current={item.id === activeNav ? 'page' : undefined}
              className={cn(
                'rounded-lg px-3 py-2 text-sm',
                item.id === activeNav && 'bg-sidebar-line font-semibold text-white',
              )}
            >
              {item.label}
            </div>
          ))}
        </nav>

        <CreditSummary balance={balance} />
      </aside>

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  )
}

function CreditSummary({ balance }: { balance: CreditBalance }) {
  const remaining = remainingCredits(balance)
  const total = balance.monthly.total + balance.welcome.remaining
  const ratio = total > 0 ? Math.round((remaining / total) * 100) : 0

  return (
    <section aria-label="크레딧" className="mt-6 rounded-card border border-sidebar-line p-3">
      <p className="text-xs text-ink-subtle">크레딧</p>
      <p className="mt-1 text-sm font-bold text-white">{remaining} 남음</p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-sidebar-line">
        <div className="h-full bg-brand" style={{ width: `${ratio}%` }} />
      </div>
      <p className="mt-2 text-xs text-ink-subtle">
        사용 {balance.monthly.used} / {balance.monthly.total} · {formatMonthDay(balance.monthly.resetsAt)}{' '}
        리셋
      </p>
      <div className="mt-2 rounded-lg border border-sidebar-line p-2 text-xs">
        <p className="text-ink-subtle">가입 환영 크레딧</p>
        <p className="mt-0.5 font-semibold text-white">
          {balance.welcome.remaining} 남음 · {formatMonthDay(balance.welcome.expiresAt)}까지
        </p>
      </div>
    </section>
  )
}
