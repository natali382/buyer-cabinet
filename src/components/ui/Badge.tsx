import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type BadgeTone = 'neutral' | 'brand' | 'info' | 'success' | 'warning' | 'danger' | 'accent'

const tones: Record<BadgeTone, { badge: string; dot: string }> = {
  neutral: { badge: 'bg-stone-100 text-stone-700', dot: 'bg-stone-400' },
  brand: { badge: 'bg-brand-100 text-brand-700', dot: 'bg-brand-500' },
  info: { badge: 'bg-sky-100 text-sky-700', dot: 'bg-sky-300' },
  success: { badge: 'bg-mint-100 text-mint-700', dot: 'bg-mint-300' },
  warning: { badge: 'bg-sun-200 text-sun-800', dot: 'bg-sun-300' },
  danger: { badge: 'bg-pink-100 text-pink-700', dot: 'bg-pink-500' },
  accent: { badge: 'bg-peach-100 text-peach-700', dot: 'bg-peach-300' },
}

interface BadgeProps {
  tone?: BadgeTone
  /** Цветная точка слева — помогает различать статусы не только по тексту. */
  dot?: boolean
  size?: 'sm' | 'md'
  className?: string
  children: ReactNode
}

export function Badge({
  tone = 'neutral',
  dot = false,
  size = 'sm',
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-semibold whitespace-nowrap',
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm',
        tones[tone].badge,
        className,
      )}
    >
      {dot && (
        <span
          className={cn('size-2 rounded-full ring-2 ring-white/70', tones[tone].dot)}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
