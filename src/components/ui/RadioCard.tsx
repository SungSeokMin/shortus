import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface RadioCardProps<T extends string> {
  name: string
  value: T
  checked: boolean
  onSelect: (value: T) => void
  children: ReactNode
  className?: string
}

/** 카드 전체가 선택 영역인 라디오. 플랜 선택처럼 설명이 긴 선택지에 쓴다. */
export function RadioCard<T extends string>({
  name,
  value,
  checked,
  onSelect,
  children,
  className,
}: RadioCardProps<T>) {
  return (
    <label
      className={cn(
        'flex cursor-pointer gap-3 rounded-card border p-4 transition-colors',
        checked
          ? 'border-brand bg-brand-soft ring-1 ring-brand'
          : 'border-line bg-surface hover:border-ink-subtle',
        className,
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onSelect(value)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={cn(
          'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand',
          checked ? 'border-brand' : 'border-ink-subtle',
        )}
      >
        {checked && <span className="size-2.5 rounded-full bg-brand" />}
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </label>
  )
}
