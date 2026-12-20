import type { KeyboardEvent } from 'react'
import { SCENARIOS, type ScenarioId } from '@/entities/order/scenarios'
import { cn } from '@/lib/cn'

interface DemoSwitcherProps {
  value: ScenarioId
  onChange: (value: ScenarioId) => void
}

/**
 * Переключатель демо-состояний. Нарочно выглядит иначе, чем интерфейс покупателя
 * (тёмная плашка с пометкой «Демо»), чтобы его не приняли за часть продукта.
 * Кнопки переносятся на новую строку, а не прячутся за прокруткой: все состояния видны сразу.
 */
export function DemoSwitcher({ value, onChange }: DemoSwitcherProps) {
  // Радиогруппа по стандарту: стрелки переключают вариант
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const index = SCENARIOS.findIndex((s) => s.id === value)
    const next = SCENARIOS[(index + step + SCENARIOS.length) % SCENARIOS.length]
    onChange(next.id)
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-id="${next.id}"]`)?.focus()
  }

  return (
    <section
      aria-label="Демо-режим"
      className="border-brand-300 bg-brand-50/60 rounded-card border border-dashed p-3 sm:p-4"
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pb-3">
        <span className="bg-brand-100 text-brand-700 rounded-md px-2 py-0.5 text-xs font-bold tracking-wide uppercase">
          Демо
        </span>
        <span className="text-muted text-sm">
          Посмотрите, как меняется страница на разных этапах
        </span>
      </div>
      <div
        role="radiogroup"
        aria-label="Демо-состояние заявки"
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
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
                'h-10 rounded-lg border px-4 text-sm font-semibold whitespace-nowrap transition-colors',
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
    </section>
  )
}
