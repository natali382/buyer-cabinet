import type { Order, OrderItem, PaymentState, Stage } from './types'

/**
 * Демо-состояния для проверки интерфейса.
 *
 * «matching» — это ровно учебные данные (9 из 10 подобрано, счёт на 9 позиций).
 * Остальные состояния получены из них предсказуемыми преобразованиями,
 * поэтому суммы и счёт везде остаются согласованными.
 */
export const SCENARIOS = [
  { id: 'received', label: 'Получена' },
  { id: 'matching', label: 'Подбор (из ТЗ)' },
  { id: 'offer_ready', label: 'Нужна оплата' },
  { id: 'assembling', label: 'Оплачена' },
  { id: 'shipped', label: 'В доставке' },
  { id: 'completed', label: 'Выполнена' },
  { id: 'cancelled', label: 'Отменена' },
] as const satisfies readonly { id: Stage; label: string }[]

export type ScenarioId = (typeof SCENARIOS)[number]['id']

export const DEFAULT_SCENARIO: ScenarioId = 'matching'

export function isScenarioId(value: string | null): value is ScenarioId {
  return SCENARIOS.some((s) => s.id === value)
}

/** Ещё ничего не подобрано: у позиций нет предложений и цен. */
const resetMatching = (item: OrderItem): OrderItem => ({
  ...item,
  status: 'pending',
  supplierName: null,
  supplierSku: null,
  unitPriceKopecks: null,
  lineTotalKopecks: null,
  shippingEta: null,
})

/** Подбор завершён: то, что не нашли, помечаем «нет у поставщиков». */
const finishMatching = (item: OrderItem): OrderItem =>
  item.status === 'pending' ? { ...item, status: 'unavailable' } : item

/** Демо: показывает ту же заявку на другом этапе. Реальные данные не меняет. */
export function applyScenario(base: Order, scenario: ScenarioId): Order {
  const patch = (
    stage: Stage,
    payment: PaymentState,
    map?: (i: OrderItem) => OrderItem,
  ): Order => ({
    ...base,
    stage,
    payment,
    invoice: payment === 'not_issued' || payment === 'not_required' ? null : base.invoice,
    items: map ? base.items.map(map) : base.items,
  })

  switch (scenario) {
    case 'received':
      return patch('received', 'not_issued', resetMatching)
    case 'matching':
      return base
    case 'offer_ready':
      return patch('offer_ready', 'awaiting', finishMatching)
    case 'assembling':
      return patch('assembling', 'paid', finishMatching)
    case 'shipped':
      return patch('shipped', 'paid', finishMatching)
    case 'completed':
      return patch('completed', 'paid', finishMatching)
    case 'cancelled':
      return patch('cancelled', 'not_required')
  }
}
