import { Badge, Card } from '@/components/ui'
import type { OrderItem, Stage } from '@/entities/order/types'
import { cn } from '@/lib/cn'
import { formatKopecks } from '@/lib/format'

/**
 * Колонки таблицы на компьютере: № · позиция (со сроком отгрузки) · кол-во × цена · сумма.
 * На телефоне та же разметка складывается в карточку — одна разметка на оба вида.
 */
const COLUMNS = 'lg:grid-cols-[1.75rem_minmax(0,1fr)_9rem_7rem]'

/** Пока менеджер не взял заявку в работу, позиции «ждут подбора», а не «ищутся». */
/** Как выглядит позиция без предложения: подбор ещё не начат, идёт или остановлен отменой. */
type PendingMode = 'waiting' | 'searching' | 'stopped'
const PENDING_LABEL: Record<PendingMode, string> = {
  waiting: 'Ждёт подбора',
  searching: 'Ищем у поставщиков',
  stopped: 'Поиск остановлен',
}
const PENDING_HINT: Record<PendingMode, string> = {
  waiting: 'цена и срок появятся после подбора',
  searching: 'цена и срок появятся после подбора',
  stopped: 'заявка отменена',
}

function ArrowIcon() {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-1 shrink-0"
    >
      <path d="M6 4v9a3 3 0 0 0 3 3h10M15 12l4 4-4 4" />
    </svg>
  )
}

/** Подпись поля, видимая только на телефоне (на компьютере её заменяет заголовок колонки). */
function MobileLabel({ children }: { children: string }) {
  return <span className="text-muted lg:hidden">{children}: </span>
}

interface ItemRowProps {
  item: OrderItem
  index: number
  mode: PendingMode
}

function ItemRow({ item, index, mode }: ItemRowProps) {
  const matched = item.status === 'matched'
  const pending = item.status === 'pending'
  const unavailable = item.status === 'unavailable'

  return (
    <li
      id={`item-${item.id}`}
      tabIndex={-1}
      className={cn(
        'focus-visible:ring-brand-500 grid scroll-mt-36 grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 gap-y-1.5 px-4 py-3.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset lg:items-baseline lg:gap-x-4',
        COLUMNS,
        // Полоска слева — статус строки с одного взгляда: зелёная — подобрано,
        // жёлтая — без предложения (ищем или не нашли). Красный не используем: это не ошибка.
        matched && 'shadow-[inset_3px_0_0_var(--color-mint-300)]',
        pending &&
          mode === 'searching' &&
          'bg-sun-200/50 shadow-[inset_3px_0_0_var(--color-sun-300)]',
        unavailable && 'bg-sun-200/30 shadow-[inset_3px_0_0_var(--color-sun-300)]',
      )}
    >
      <span className="text-muted row-span-3 lg:row-span-1">{index + 1}</span>

      {/* Что просили → что предлагаем */}
      <div className="min-w-0">
        <p className="text-muted break-words">
          <span className="sr-only">Вы запросили: </span>
          {item.clientName}
        </p>
        <div className="mt-1 flex gap-1.5">
          <span className="text-muted">
            <ArrowIcon />
          </span>
          <div className="min-w-0">
            {matched && (
              <>
                <p className="font-semibold break-words">
                  <span className="sr-only">Предлагаем: </span>
                  {item.supplierName}
                </p>
                <p className="text-muted mt-0.5 text-xs">
                  {item.supplierSku && <>арт. {item.supplierSku} · </>}
                  отгрузка {item.shippingEta ?? 'уточняется'}
                </p>
              </>
            )}
            {pending && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Badge tone={mode === 'searching' ? 'warning' : 'neutral'} dot>
                  {PENDING_LABEL[mode]}
                </Badge>
                <span className="text-muted text-xs">{PENDING_HINT[mode]}</span>
              </div>
            )}
            {unavailable && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Badge tone="warning" dot>
                  Не нашли у поставщиков
                </Badge>
                <span className="text-muted text-xs">платить за неё не нужно</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="lg:text-right">
        <MobileLabel>Кол-во</MobileLabel>
        <span className="font-medium">
          {item.quantity} {item.unit}
        </span>
        {item.unitPriceKopecks !== null && (
          <span className="text-muted">
            {' × '}
            {formatKopecks(item.unitPriceKopecks)}
          </span>
        )}
      </div>

      <div className="lg:text-right">
        <MobileLabel>Сумма</MobileLabel>
        {item.lineTotalKopecks !== null ? (
          <span className="font-semibold">{formatKopecks(item.lineTotalKopecks)}</span>
        ) : (
          // Не «0 ₽» и не пустота: словами объясняем, почему суммы нет
          <span className="text-muted">
            {unavailable || mode === 'stopped' ? 'не входит в счёт' : 'уточняется'}
          </span>
        )}
      </div>
    </li>
  )
}

export function ItemsList({ items, stage }: { items: OrderItem[]; stage: Stage }) {
  const mode: PendingMode =
    stage === 'received' ? 'waiting' : stage === 'cancelled' ? 'stopped' : 'searching'
  const count = (status: OrderItem['status']) => items.filter((i) => i.status === status).length
  // Ссылка нужна, только когда неподобранное теряется среди подобранного.
  // Если не подобрано ничего (заявка только получена), искать нечего — весь список такой.
  const firstOpen = count('matched') > 0 ? items.find((i) => i.status !== 'matched') : undefined
  const chips = [
    { status: 'matched', label: 'подобраны', tone: 'success' },
    {
      status: 'pending',
      label: { waiting: 'ждут подбора', searching: 'ищем', stopped: 'поиск остановлен' }[mode],
      tone: mode === 'searching' ? 'warning' : 'neutral',
    },
    { status: 'unavailable', label: 'не нашли у поставщиков', tone: 'warning' },
  ] as const

  return (
    <Card className="overflow-hidden">
      <div className="border-line border-b px-4 py-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-bold">Товары по заявке</h2>
          <p className="text-muted text-sm">Ваша позиция → подобранный товар поставщика</p>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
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
              className="text-brand-600 text-sm font-semibold underline-offset-4 hover:underline"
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
        className={cn(
          'text-muted bg-canvas border-line hidden border-b px-4 py-2 text-xs font-semibold lg:grid lg:gap-x-4',
          COLUMNS,
        )}
      >
        <span>№</span>
        <span>Позиция заявки → товар поставщика</span>
        <span className="text-right">Кол-во × цена</span>
        <span className="text-right">Сумма</span>
      </div>

      <ol className="divide-line divide-y">
        {items.map((item, index) => (
          <ItemRow key={item.id} item={item} index={index} mode={mode} />
        ))}
      </ol>
    </Card>
  )
}
