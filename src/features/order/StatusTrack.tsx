import { useId, useState } from 'react'
import { Badge, Card, CheckIcon, ChevronRightIcon } from '@/components/ui'
import {
  getStepState,
  STAGE_FLOW,
  STAGE_LABELS,
  type PaymentView,
  type StepState,
} from '@/entities/order/status'
import type { PaymentState, Stage } from '@/entities/order/types'
import { cn } from '@/lib/cn'

interface StatusTrackProps {
  stage: Stage
  payment: PaymentState
  paymentView: PaymentView
}

const PAYMENT_STEPS: { id: PaymentState; label: string }[] = [
  { id: 'not_issued', label: 'Счёт не выставлен' },
  { id: 'awaiting', label: 'Ожидает оплаты' },
  { id: 'paid', label: 'Оплачено' },
]

const CURRENT_PAYMENT_COLOR: Partial<Record<PaymentView['tone'], string>> & { neutral: string } = {
  neutral: 'bg-brand-300',
  warning: 'bg-sun-300',
  success: 'bg-mint-300',
}

function StepDot({ state, index }: { state: StepState; index: number }) {
  return (
    <span
      className={cn(
        'relative z-10 grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold',
        state === 'done' && 'bg-brand-600 text-white',
        state === 'current' && 'bg-surface text-brand-700 ring-brand-600 ring-2 ring-inset',
        state === 'upcoming' && 'bg-surface text-muted ring-line ring-1 ring-inset',
      )}
    >
      {state === 'done' ? <CheckIcon width={16} height={16} strokeWidth={2.5} /> : index + 1}
    </span>
  )
}

/**
 * Две независимые шкалы: обработка заявки (процесс компании) и оплата (действие покупателя).
 * На телефоне этапы идут столбиком, на компьютере — в строку.
 */
export function StatusTrack({ stage, payment, paymentView }: StatusTrackProps) {
  const cancelled = stage === 'cancelled'
  const paymentIndex = PAYMENT_STEPS.findIndex((s) => s.id === payment)
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const currentIndex = STAGE_FLOW.findIndex((step) => getStepState(step, stage) === 'current')
  const doneCount = STAGE_FLOW.filter((step) => getStepState(step, stage) === 'done').length

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold">Ход обработки</h2>
        {cancelled && (
          <Badge tone="danger" dot>
            Заявка отменена
          </Badge>
        )}
      </div>

      {/* Телефон: компактная сводка вместо шести строк; полный список — по кнопке */}
      <div className="mt-4 md:hidden">
        <p className="text-sm">
          {currentIndex >= 0 ? (
            <>
              <span className="text-muted">
                Этап {currentIndex + 1} из {STAGE_FLOW.length}:
              </span>{' '}
              <b>{STAGE_LABELS[STAGE_FLOW[currentIndex]]}</b>
            </>
          ) : cancelled ? (
            <span className="text-muted">Обработка остановлена</span>
          ) : (
            <b>Все этапы пройдены</b>
          )}
        </p>
        <div className="mt-2.5 flex gap-1" aria-hidden="true">
          {STAGE_FLOW.map((step, i) => (
            <span
              key={step}
              className={cn(
                'h-1.5 flex-1 rounded-full',
                i < doneCount ? 'bg-brand-600' : i === currentIndex ? 'bg-brand-300' : 'bg-line',
              )}
            />
          ))}
        </div>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((v) => !v)}
          className="text-brand-700 mt-3 inline-flex items-center gap-1 text-sm font-semibold"
        >
          {expanded ? 'Свернуть этапы' : 'Все этапы'}
          <ChevronRightIcon
            width={16}
            height={16}
            className={cn('transition-transform', expanded ? '-rotate-90' : 'rotate-90')}
          />
        </button>
      </div>

      <ol
        id={listId}
        className={cn(
          'mt-5 gap-0 md:grid md:grid-cols-6 md:gap-2',
          expanded ? 'grid' : 'hidden',
          cancelled && 'opacity-50',
        )}
      >
        {STAGE_FLOW.map((step, index) => {
          const state = getStepState(step, stage)
          const isLast = index === STAGE_FLOW.length - 1
          return (
            <li
              key={step}
              aria-current={state === 'current' ? 'step' : undefined}
              className="relative flex gap-3 pb-5 md:flex-col md:gap-2 md:pb-0"
            >
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-7 bottom-0 left-3.5 w-0.5 -translate-x-1/2 md:top-3.5 md:right-[-0.5rem] md:bottom-auto md:left-7 md:h-0.5 md:w-auto md:translate-x-0',
                    state === 'done' ? 'bg-brand-600' : 'bg-line',
                  )}
                />
              )}
              <StepDot state={state} index={index} />
              <div className="pt-1 md:pt-0">
                <div
                  className={cn(
                    'text-sm leading-snug font-semibold',
                    state === 'upcoming' && 'text-muted font-medium',
                  )}
                >
                  {STAGE_LABELS[step]}
                </div>
                {state === 'current' && !cancelled && (
                  <div className="text-brand-700 mt-0.5 text-xs font-semibold">Сейчас</div>
                )}
                <span className="sr-only">
                  {state === 'done'
                    ? '— пройден'
                    : state === 'current'
                      ? '— текущий этап'
                      : '— впереди'}
                </span>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="border-line mt-5 border-t pt-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 className="text-sm font-semibold">Оплата</h3>
          <Badge tone={paymentView.tone} dot>
            {paymentView.label}
          </Badge>
        </div>
        <p className="text-muted mt-1.5 text-sm">{paymentView.hint}</p>
        {paymentIndex >= 0 && (
          <div className="mt-3 flex gap-1.5" aria-hidden="true">
            {PAYMENT_STEPS.map((s, i) => (
              <span
                key={s.id}
                title={s.label}
                className={cn(
                  'h-1.5 flex-1 rounded-full',
                  i < paymentIndex && 'bg-mint-300',
                  // Цвет текущего шага — по смыслу подписи: жёлтый, только когда оплату действительно ждём
                  i === paymentIndex && CURRENT_PAYMENT_COLOR[paymentView.tone],
                  i > paymentIndex && 'bg-line',
                )}
              />
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}
