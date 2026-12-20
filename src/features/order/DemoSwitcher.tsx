import { SCENARIOS, type ScenarioId } from '@/entities/order/scenarios'
import { cn } from '@/lib/cn'

interface DemoSwitcherProps {
  value: ScenarioId
  onChange: (value: ScenarioId) => void
}

/**
 * Переключатель демо-состояний. Нарочно выглядит иначе, чем интерфейс покупателя
 * (тёмная плашка с пометкой «Демо»), чтобы его не приняли за часть продукта.
 */
export function DemoSwitcher({ value, onChange }: DemoSwitcherProps) {
  return (
    <div className="bg-ink rounded-2xl p-2 text-white sm:flex sm:items-center sm:gap-3">
      <div className="flex items-center gap-2 px-2 pt-1 pb-2 text-xs sm:pb-1">
        <span className="bg-sun-300 text-ink rounded-md px-1.5 py-0.5 font-bold">ДЕМО</span>
        <span className="text-white/70 sm:whitespace-nowrap">Состояние заявки:</span>
      </div>
      <div
        role="radiogroup"
        aria-label="Демо-состояние заявки"
        className="-mx-2 flex [scrollbar-width:none] gap-1 overflow-x-auto px-2 pb-1 sm:mx-0 sm:px-0 sm:pb-0"
      >
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={value === s.id}
            onClick={() => onChange(s.id)}
            className={cn(
              'shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
              value === s.id
                ? 'text-ink bg-white'
                : 'text-white/75 hover:bg-white/10 hover:text-white',
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}
