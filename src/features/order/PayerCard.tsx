import { Badge, Card } from '@/components/ui'
import type { PayerDto } from '@/entities/order/types'

export function PayerCard({ payer }: { payer: PayerDto }) {
  const rows: [string, string][] = [
    ['ИНН', payer.inn],
    ['КПП', payer.kpp],
    ['Адрес', payer.address],
    ['Email', payer.email],
  ]

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold">Плательщик</h2>
        {payer.isFictional && <Badge tone="neutral">Учебные данные</Badge>}
      </div>
      <p className="mt-3 font-semibold">{payer.name}</p>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd className="font-medium break-words tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {payer.note && <p className="text-muted mt-4 text-xs">{payer.note}</p>}
    </Card>
  )
}
