import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

const cardVariants = cva('rounded-card border bg-surface', {
  variants: {
    tone: {
      default: 'border-line',
      highlight: 'border-brand ring-1 ring-brand',
    },
    padding: {
      none: '',
      sm: 'p-4',
      md: 'p-5',
    },
  },
  defaultVariants: { tone: 'default', padding: 'md' },
})

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export function Card({ className, tone, padding, ...props }: CardProps) {
  return <div className={cn(cardVariants({ tone, padding }), className)} {...props} />
}
