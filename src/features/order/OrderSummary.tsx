import { AlertIcon, Badge, Card, ClockIcon } from '@/components/ui'
import type { PaymentView } from '@/entities/order/status'
import type { OrderTotals } from '@/entities/order/totals'
import type { InvoiceDto, OrderItem, Stage } from '@/entities/order/types'
import { formatKopecks, plural } from '@/lib/format'
import { InvoiceButton } from './InvoiceButton'

const PAY_STEPS = [
  'Скачайте счёт и проверьте позиции.',
  'Оплатите банковским переводом по реквизитам из счёта.',
  'Мы увидим оплату и начнём собирать заказ — статус обновится здесь.',
]

interface OrderSummaryProps {
  stage: Stage
  totals: OrderTotals
  items: OrderItem[]
  invoice: InvoiceDto | null
  paymentView: PaymentView
}

/** Итог и счёт. Главное правило: не выдавать предварительную сумму за окончательную. */
export function OrderSummary({ stage, totals, items, invoice, paymentView }: OrderSummaryProps) {
  const nothingPriced = totals.matchedCount === 0
  const pending = items.filter((i) => i.status === 'pending')
  const progress = Math.round((totals.matchedCount / Math.max(totals.totalCount, 1)) * 100)

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold">
          {stage === 'cancelled'
            ? 'Сумма заявки'
            : totals.isFinal || nothingPriced
              ? 'Итого'
              : 'Предварительный итог'}
        </h2>
        <Badge tone={paymentView.tone} dot>
          {paymentView.label}
        </Badge>
      </div>

      {nothingPriced ? (
        <p className="mt-3 text-xl font-bold">Посчитаем после подбора</p>
      ) : (
        <p className="mt-2 text-3xl font-bold tracking-tight">
          {formatKopecks(totals.pricedKopecks)}
        </p>
      )}

      <div className="mt-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Подобрано</span>
          <span className="font-semibold">
            {totals.matchedCount} из {totals.totalCount}{' '}
            {plural(totals.totalCount, ['позиции', 'позиций', 'позиций'])}
          </span>
        </div>
        <div
          className="bg-canvas mt-2 h-1.5 overflow-hidden rounded-full"
          role="progressbar"
          aria-label="Подобрано позиций"
          aria-valuemin={0}
          aria-valuemax={totals.totalCount}
          aria-valuenow={totals.matchedCount}
        >
          <div className="bg-brand-600 h-full rounded-full" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {pending.length > 0 && !nothingPriced && stage !== 'cancelled' && (
        <div className="bg-sun-200 border-sun-300 mt-4 flex gap-3 rounded-lg border p-3.5 text-sm">
          <ClockIcon width={18} height={18} className="text-sun-800 mt-0.5 shrink-0" />
          <p>
            <b>Сумма может вырасти.</b> В итог входят только подобранные позиции. Ещё ищем:{' '}
            {pending.map((i) => `${i.clientName} (${i.quantity} ${i.unit})`).join(', ')}. Когда
            найдём, добавим стоимость и обновим счёт.
          </p>
        </div>
      )}

      {totals.unavailableCount > 0 && (
        <p className="text-muted mt-4 text-sm">
          Не нашли у поставщиков: {totals.unavailableCount}{' '}
          {plural(totals.unavailableCount, ['позиция', 'позиции', 'позиций'])}. В итог и счёт{' '}
          {totals.unavailableCount > 1 ? 'они не входят' : 'она не входит'}.
        </p>
      )}

      <div className="mt-5">
        {stage === 'offer_ready' && invoice ? (
          // Единственное место, где покупатель должен действовать, — выделяем рамкой
          // цвета «нужно действие» и кладём кнопку счёта внутрь, рядом с первым шагом.
          <section
            aria-labelledby="pay-steps"
            className="border-sun-300 bg-sun-200/60 rounded-lg border-2 p-4"
          >
            <h3 id="pay-steps" className="flex items-center gap-2 text-sm font-bold">
              <AlertIcon width={18} height={18} className="text-sun-800 shrink-0" />
              Как оплатить заказ
            </h3>
            <ol className="mt-3 grid list-none gap-3 p-0 text-sm">
              {PAY_STEPS.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="bg-brand-600 grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold text-white"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
            <InvoiceButton invoice={invoice} className="mt-4" />
          </section>
        ) : (
          <InvoiceButton invoice={invoice} cancelled={stage === 'cancelled'} />
        )}
        <p className="text-muted mt-2 text-center text-xs">
          {invoice
            ? `Счёт ${invoice.number}${invoice.isTraining ? ' · учебный, не для оплаты' : ''}`
            : stage === 'cancelled'
              ? 'Оплачивать его не нужно'
              : 'Появится, когда посчитаем стоимость'}
        </p>
      </div>
    </Card>
  )
}
