import type { KeyboardEvent } from 'react'
import { ChevronRightIcon } from '@/components/ui'
import { SCENARIOS, type ScenarioId } from '@/entities/order/scenarios'
import { cn } from '@/lib/cn'

interface DemoSwitcherProps {
  value: ScenarioId
  onChange: (value: ScenarioId) => void
}

function DemoTag() {
  return (
    <span className="bg-brand-100 text-brand-700 shrink-0 rounded-md px-2 py-0.5 text-xs font-bold tracking-wide uppercase">
      Демо
    </span>
  )
}

/**
 * Переключатель демо-состояний. Закреплён под шапкой, чтобы менять состояние,
 * не теряя из виду нужное место страницы (например, итог или таблицу).
 *
 * Телефон: стрелки ‹ › листают этапы по порядку, нажатие на название открывает
 * системный список всех состояний. Компьютер: все состояния кнопками в один ряд.
 *
 * Пунктирная рамка отличает его от интерфейса покупателя: это инструмент для проверяющего.
 */
export function DemoSwitcher({ value, onChange }: DemoSwitcherProps) {
  const index = SCENARIOS.findIndex((s) => s.id === value)
  const go = (step: number) => {
    const next = index + step
    if (next >= 0 && next < SCENARIOS.length) onChange(SCENARIOS[next].id)
  }

  // Радиогруппа по стандарту: стрелки переключают вариант
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = SCENARIOS[(index + step + SCENARIOS.length) % SCENARIOS.length]
    onChange(next.id)
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-id="${next.id}"]`)?.focus()
  }

  const arrow =
    'bg-surface border-line text-ink hover:bg-brand-50 grid size-9 shrink-0 place-items-center rounded-lg border transition-colors disabled:opacity-40'

  return (
    <section
      aria-label="Демо-режим: состояние заявки"
      className="border-brand-300 bg-brand-50 rounded-card sticky top-16 z-20 border border-dashed p-2 shadow-[0_-9px_0_0_var(--color-canvas),0_6px_12px_-6px_rgb(16_24_40/0.15)] sm:top-[4.5rem] sm:shadow-[0_-17px_0_0_var(--color-canvas),0_6px_12px_-6px_rgb(16_24_40/0.15)]"
    >
      {/* Телефон и планшет */}
      <div className="flex items-center gap-1.5 lg:hidden">
        <span className="pl-1">
          <DemoTag />
        </span>
        <button
          type="button"
          className={arrow}
          onClick={() => go(-1)}
          disabled={index <= 0}
          aria-label="Предыдущее состояние"
        >
          <ChevronRightIcon width={18} height={18} className="rotate-180" />
        </button>

        <div className="bg-surface border-line relative flex h-9 min-w-0 flex-1 items-center rounded-lg border">
          <select
            aria-label="Состояние заявки"
            value={value}
            onChange={(event) => onChange(event.target.value as ScenarioId)}
            className="h-full w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent pr-12 pl-3 text-sm font-semibold outline-none"
          >
            {SCENARIOS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <span
            aria-hidden="true"
            className="text-muted pointer-events-none absolute right-3 flex items-center gap-1 text-xs"
          >
            {index + 1}/{SCENARIOS.length}
            <ChevronRightIcon width={14} height={14} className="rotate-90" />
          </span>
        </div>

        <button
          type="button"
          className={arrow}
          onClick={() => go(1)}
          disabled={index >= SCENARIOS.length - 1}
          aria-label="Следующее состояние"
        >
          <ChevronRightIcon width={18} height={18} />
        </button>
      </div>

      {/* Компьютер */}
      <div className="hidden items-center gap-3 lg:flex">
        <span className="flex shrink-0 items-center gap-2 pl-1">
          <DemoTag />
          <span className="text-muted text-sm">Этап заявки:</span>
        </span>
        <div
          role="radiogroup"
          aria-label="Демо-состояние заявки"
          onKeyDown={onKeyDown}
          className="flex flex-wrap gap-1.5"
        >
          {SCENARIOS.map((s) => {
            const checked = value === s.id
            return (
              <button
                key={s.id}
                data-id={s.id}
                type="button"
                role="radio"
                aria-checked={checked}
                tabIndex={checked ? 0 : -1}
                onClick={() => onChange(s.id)}
                className={cn(
                  'h-9 rounded-lg border px-3.5 text-sm font-semibold whitespace-nowrap transition-colors',
                  checked
                    ? 'bg-brand-600 border-brand-600 text-white'
                    : 'bg-surface border-line text-ink hover:border-brand-300 hover:bg-brand-50',
                )}
              >
                {s.label}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
