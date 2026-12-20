import type { OrderTotals } from '@/entities/order/totals'
import type { InvoiceDto } from '@/entities/order/types'
import { formatKopecks } from '@/lib/format'
import { InvoiceButton } from './InvoiceButton'

/** На телефоне итог и счёт всегда под рукой, даже когда покупатель листает длинный список. */
export function MobileActionBar({
  totals,
  invoice,
}: {
  totals: OrderTotals
  invoice: InvoiceDto | null
}) {
  if (!invoice) return null

  return (
    <div className="bg-surface border-line shadow-pop fixed inset-x-0 bottom-0 z-30 border-t px-4 pt-3 pb-[max(env(safe-area-inset-bottom),0.75rem)] lg:hidden">
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-muted text-xs">
            {totals.isFinal ? 'Итого' : 'Предварительный итог'}
          </div>
          <div className="truncate text-lg font-bold">{formatKopecks(totals.pricedKopecks)}</div>
        </div>
        <InvoiceButton invoice={invoice} compact />
      </div>
    </div>
  )
}
