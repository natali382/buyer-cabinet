import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type BadgeTone = 'neutral' | 'brand' | 'info' | 'success' | 'warning' | 'danger'

const tones: Record<BadgeTone, { badge: string; dot: string }> = {
  neutral: { badge: 'bg-stone-100 text-stone-700', dot: 'bg-stone-400' },
  brand: { badge: 'bg-brand-50 text-brand-700', dot: 'bg-brand-500' },
  info: { badge: 'bg-sky-50 text-sky-700', dot: 'bg-sky-500' },
  success: { badge: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  warning: { badge: 'bg-amber-50 text-amber-800', dot: 'bg-amber-500' },
  danger: { badge: 'bg-red-50 text-red-700', dot: 'bg-red-500' },
}

interface BadgeProps {
  tone?: BadgeTone
  /** Цветная точка слева — помогает различать статусы не только по тексту. */
  dot?: boolean
  className?: string
  children: ReactNode
}

export function Badge({ tone = 'neutral', dot = false, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        tones[tone].badge,
        className,
      )}
    >
      {dot && <span className={cn('size-1.5 rounded-full', tones[tone].dot)} aria-hidden="true" />}
      {children}
    </span>
  )
}
