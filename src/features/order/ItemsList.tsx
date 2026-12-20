import { Badge, Card, ClockIcon, TruckIcon } from '@/components/ui'
import type { OrderItem, Stage } from '@/entities/order/types'
import { cn } from '@/lib/cn'
import { formatKopecks } from '@/lib/format'

function ArrowDownRight() {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4v9a3 3 0 0 0 3 3h10M15 12l4 4-4 4" />
    </svg>
  )
}

/** Пока менеджер не взял заявку в работу, позиции «ждут подбора», а не «ищутся». */
const pendingLabel = (notStarted: boolean) => (notStarted ? 'Ждёт подбора' : 'Ищем у поставщиков')

interface ItemRowProps {
  item: OrderItem
  index: number
  notStarted: boolean
}

function ItemRow({ item, index, notStarted }: ItemRowProps) {
  const matched = item.status === 'matched'
  const pending = item.status === 'pending'

  return (
    <li
      id={`item-${item.id}`}
      tabIndex={-1}
      className={cn(
        'focus-visible:ring-brand-500 grid scroll-mt-24 gap-x-5 gap-y-3 rounded-2xl p-4 outline-none focus-visible:ring-2 lg:grid-cols-[minmax(0,1fr)_8rem_10rem] lg:items-start',
        matched && 'bg-surface ring-line ring-1 ring-inset',
        pending &&
          (notStarted
            ? 'bg-surface border-line border-2 border-dashed'
            : 'bg-sun-200/30 border-sun-300 border-2 border-dashed'),
        item.status === 'unavailable' && 'bg-pink-100/50 ring-1 ring-pink-300/60 ring-inset',
      )}
    >
      {/* Названия: что просили → что предлагаем */}
      <div className="flex min-w-0 gap-3">
        <span className="bg-brand-50 text-brand-700 grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-muted text-xs font-semibold tracking-wide uppercase">
            Вы запросили
          </div>
          <p className="mt-0.5 font-medium break-words">{item.clientName}</p>

          <div className="mt-2.5 flex gap-1.5">
            <ArrowDownRight />
            <div className="min-w-0 flex-1">
              {matched && (
                <>
                  <div className="text-brand-700 text-xs font-semibold tracking-wide uppercase">
                    Предлагаем
                  </div>
                  <p className="mt-0.5 font-semibold break-words">{item.supplierName}</p>
                  {item.supplierSku && (
                    <p className="text-muted mt-0.5 text-xs">Артикул {item.supplierSku}</p>
                  )}
                </>
              )}
              {pending && (
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={notStarted ? 'neutral' : 'warning'} dot>
                    {pendingLabel(notStarted)}
                  </Badge>
                  <span className="text-muted text-sm">Цена и срок появятся после подбора</span>
                </div>
              )}
              {item.status === 'unavailable' && (
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="danger" dot>
                    Нет у поставщиков
                  </Badge>
                  <span className="text-muted text-sm">Не входит в счёт</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Количество и цена */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 pl-10 text-sm lg:block lg:pt-5 lg:pl-0 lg:text-right">
        <div className="font-semibold tabular-nums">
          {item.quantity} {item.unit}
        </div>
        <div className="text-muted tabular-nums">
          {item.unitPriceKopecks !== null
            ? `× ${formatKopecks(item.unitPriceKopecks)}`
            : 'цена уточняется'}
        </div>
      </div>

      {/* Сумма и срок */}
      <div className="flex flex-wrap items-center justify-between gap-2 pl-10 lg:block lg:pt-5 lg:pl-0 lg:text-right">
        {item.lineTotalKopecks !== null ? (
          <div className="font-display font-semibold tabular-nums">
            {formatKopecks(item.lineTotalKopecks)}
          </div>
        ) : (
          <div className="text-muted text-sm font-medium" aria-label="Сумма ещё не известна">
            Сумма —
          </div>
        )}
        {item.shippingEta ? (
          <div className="text-muted flex items-start gap-1 text-xs lg:mt-1 lg:justify-end">
            <TruckIcon width={14} height={14} className="mt-px shrink-0" />
            {item.shippingEta}
          </div>
        ) : pending ? (
          <div className="text-muted flex items-start gap-1 text-xs lg:mt-1 lg:justify-end">
            <ClockIcon width={14} height={14} />
            срок неизвестен
          </div>
        ) : null}
      </div>
    </li>
  )
}

export function ItemsList({ items, stage }: { items: OrderItem[]; stage: Stage }) {
  const notStarted = stage === 'received'
  const count = (status: OrderItem['status']) => items.filter((i) => i.status === status).length
  // Ссылка нужна, только когда неподобранное теряется среди подобранного.
  // Если не подобрано ничего (заявка только получена), искать нечего — весь список такой.
  const firstOpen = count('matched') > 0 ? items.find((i) => i.status !== 'matched') : undefined
  const chips = [
    { status: 'matched', label: 'подобраны', tone: 'success' },
    {
      status: 'pending',
      label: notStarted ? 'ждут подбора' : 'ищем',
      tone: notStarted ? 'neutral' : 'warning',
    },
    { status: 'unavailable', label: 'нет у поставщиков', tone: 'danger' },
  ] as const

  return (
    <Card className="p-3 sm:p-4">
      <div className="px-2 pt-2 pb-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-semibold">Товары по заявке</h2>
          <p className="text-muted text-sm">Ваше название и подобранный товар поставщика</p>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {chips.map(({ status, label, tone }) =>
            count(status) > 0 ? (
              <Badge key={status} tone={tone} dot>
                {count(status)} {label}
              </Badge>
            ) : null,
          )}
          {firstOpen && (
            <a
              href={`#item-${firstOpen.id}`}
              onClick={(event) => {
                // Прокручиваем сами: роутер следит за прокруткой и мешает обычному якорю
                event.preventDefault()
                const target = document.getElementById(`item-${firstOpen.id}`)
                target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                target?.focus({ preventScroll: true })
              }}
              className="text-brand-700 text-sm font-semibold underline-offset-4 hover:underline"
            >
              {firstOpen.status === 'pending'
                ? 'Показать неподобранную позицию ↓'
                : 'Показать ненайденную позицию ↓'}
            </a>
          )}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="text-muted hidden px-4 pb-2 text-xs font-semibold tracking-wide uppercase lg:grid lg:grid-cols-[minmax(0,1fr)_8rem_10rem] lg:gap-x-5"
      >
        <span className="pl-10">Позиция</span>
        <span className="text-right">Кол-во × цена</span>
        <span className="text-right">Сумма</span>
      </div>
      <ol className="grid gap-2">
        {items.map((item, index) => (
          <ItemRow key={item.id} item={item} index={index} notStarted={notStarted} />
        ))}
      </ol>
    </Card>
  )
}
