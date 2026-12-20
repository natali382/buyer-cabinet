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
    <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(env(safe-area-inset-bottom),0.75rem)] lg:hidden">
      <div className="bg-ink shadow-pop flex items-center gap-3 rounded-3xl p-2 pl-4 text-white">
        <div className="min-w-0 flex-1">
          <div className="text-xs text-white/60">{totals.isFinal ? 'Итого' : 'Предварительно'}</div>
          <div className="font-display truncate font-semibold">
            {formatKopecks(totals.pricedKopecks)}
          </div>
        </div>
        <InvoiceButton invoice={invoice} compact />
      </div>
    </div>
  )
}
