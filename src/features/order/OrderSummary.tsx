import { Badge, Card, ClockIcon } from '@/components/ui'
import type { PaymentView } from '@/entities/order/status'
import type { OrderTotals } from '@/entities/order/totals'
import type { InvoiceDto, OrderItem, Stage } from '@/entities/order/types'
import { formatKopecks, plural } from '@/lib/format'
import { InvoiceButton } from './InvoiceButton'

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
      <div className="flex items-center justify-between gap-2">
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
        <p className="font-display mt-3 text-xl font-semibold">Посчитаем после подбора</p>
      ) : (
        <p className="font-display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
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
          className="bg-brand-100 mt-2 h-2 overflow-hidden rounded-full"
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
        <div className="bg-sun-200/70 mt-4 flex gap-3 rounded-2xl p-3.5 text-sm">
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
          {totals.unavailableCount}{' '}
          {plural(totals.unavailableCount, ['позицию', 'позиции', 'позиций'])} не нашли у
          поставщиков — в итог и счёт не {totals.unavailableCount > 1 ? 'включены' : 'включена'}.
        </p>
      )}

      <div className="mt-5">
        {stage === 'offer_ready' && invoice && (
          <ol className="bg-brand-50 mb-4 grid gap-1.5 rounded-2xl p-3.5 text-sm">
            <li>
              <b>1.</b> Скачайте счёт и проверьте позиции.
            </li>
            <li>
              <b>2.</b> Оплатите банковским переводом по реквизитам из счёта.
            </li>
            <li>
              <b>3.</b> Мы увидим оплату и начнём собирать заказ — статус обновится здесь.
            </li>
          </ol>
        )}
        <InvoiceButton invoice={invoice} />
        <p className="text-muted mt-2 text-center text-xs">
          {invoice
            ? `Счёт ${invoice.number}${invoice.isTraining ? ' · учебный, не для оплаты' : ''}`
            : stage === 'cancelled'
              ? 'Счёт аннулирован'
              : 'Появится, когда посчитаем стоимость'}
        </p>
      </div>
    </Card>
  )
}
