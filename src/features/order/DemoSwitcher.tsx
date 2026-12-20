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
    <div className="bg-ink rounded-2xl p-3 text-white">
      <div className="flex items-center gap-2 px-1 pb-2.5 text-xs">
        <span className="bg-sun-300 text-ink rounded-md px-1.5 py-0.5 font-bold">ДЕМО</span>
        <span className="text-white/70">Посмотрите, как меняется страница на разных этапах:</span>
      </div>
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
                'rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
                checked
                  ? 'text-ink bg-white'
                  : 'bg-white/8 text-white/80 hover:bg-white/15 hover:text-white',
              )}
            >
              {s.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
