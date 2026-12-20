import type { OrderItem } from './types'

export interface OrderTotals {
  /** Сумма по позициям с ценой, в копейках. */
  pricedKopecks: number
  totalCount: number
  matchedCount: number
  pendingCount: number
  unavailableCount: number
  /** Итог окончательный: нет позиций, которые ещё подбираются. */
  isFinal: boolean
}

/** Итог считаем сами по строкам, а не берём готовое число — так он всегда согласован с таблицей. */
export function calculateTotals(items: OrderItem[]): OrderTotals {
  let pricedKopecks = 0
  let matchedCount = 0
  let pendingCount = 0
  let unavailableCount = 0

  for (const item of items) {
    if (item.status === 'matched') {
      matchedCount += 1
      pricedKopecks += item.lineTotalKopecks ?? 0
    } else if (item.status === 'pending') {
      pendingCount += 1
    } else {
      unavailableCount += 1
    }
  }

  return {
    pricedKopecks,
    totalCount: items.length,
    matchedCount,
    pendingCount,
    unavailableCount,
    isFinal: pendingCount === 0,
  }
}
