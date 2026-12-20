import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type TileTone = 'brand' | 'sun' | 'mint' | 'pink' | 'sky' | 'peach'

const tones: Record<TileTone, { tile: string; icon: string }> = {
  brand: { tile: 'bg-brand-100', icon: 'bg-brand-600 text-white' },
  sun: { tile: 'bg-sun-200', icon: 'bg-ink text-sun-300' },
  mint: { tile: 'bg-mint-100', icon: 'bg-mint-300 text-ink' },
  pink: { tile: 'bg-pink-100', icon: 'bg-pink-300 text-ink' },
  sky: { tile: 'bg-sky-100', icon: 'bg-sky-300 text-ink' },
  peach: { tile: 'bg-peach-100', icon: 'bg-peach-300 text-ink' },
}

interface TileProps {
  tone?: TileTone
  icon?: ReactNode
  label: ReactNode
  /** Крупное значение. Если не передано — показывается скелетон (данные ещё грузятся). */
  value?: ReactNode
  className?: string
}

/** Цветная плитка со счётчиком: «В пути — 2», «Получено — 14». */
export function Tile({ tone = 'brand', icon, label, value, className }: TileProps) {
  return (
    <div className={cn('rounded-card flex flex-col gap-4 p-4 sm:p-5', tones[tone].tile, className)}>
      {icon && (
        <span className={cn('grid size-10 place-items-center rounded-2xl', tones[tone].icon)}>
          {icon}
        </span>
      )}
      <div>
        <div className="font-display text-2xl font-semibold sm:text-3xl">
          {value ?? <span className="inline-block h-8 w-10 animate-pulse rounded-lg bg-black/10" />}
        </div>
        <div className="text-ink/70 mt-0.5 text-sm font-medium">{label}</div>
      </div>
    </div>
  )
}
