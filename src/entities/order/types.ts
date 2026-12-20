/**
 * Модель данных заявки. Повторяет формат учебного order.json:
 * все деньги — в копейках (целые числа), чтобы не было ошибок округления.
 */

/** Статус позиции в исходных данных учётной системы. */
export type ItemStatusDto = 'matched' | 'pending'

export interface OrderItemDto {
  id: number
  /** Как позицию назвал покупатель в заявке. */
  clientName: string
  /** Какой товар поставщика подобрали. null — ещё не подобран. */
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  /** Срок отгрузки, если известен. */
  shippingEta: string | null
  status: ItemStatusDto
}

export interface PayerDto {
  name: string
  inn: string
  kpp: string
  address: string
  email: string
  isFictional: boolean
  note: string
}

export interface InvoiceDto {
  number: string
  filename: string
  url: string
  isTraining: boolean
  note: string
}

export interface OrderDto {
  number: string
  paymentStatus: 'unpaid' | 'paid'
  processedCount: number
  totalCount: number
  currency: 'RUB'
  totalKopecks: number
  payer: PayerDto
  invoice: InvoiceDto
  items: OrderItemDto[]
  processingNote?: string
}

/* ---------- Модель интерфейса ---------- */

/**
 * Статус позиции глазами покупателя:
 * matched — подобрана; pending — ищем; unavailable — не нашли, в счёт не входит.
 */
export type ItemStatus = 'matched' | 'pending' | 'unavailable'

export interface OrderItem extends Omit<OrderItemDto, 'status'> {
  status: ItemStatus
}

/** Этапы обработки заявки (процесс компании). */
export type Stage =
  'received' | 'matching' | 'offer_ready' | 'assembling' | 'shipped' | 'completed' | 'cancelled'

/** Состояние оплаты — отдельная ось, не смешивается с обработкой. */
export type PaymentState = 'not_issued' | 'awaiting' | 'paid' | 'not_required'

export interface Order {
  number: string
  stage: Stage
  payment: PaymentState
  payer: PayerDto
  /** Счёт. null — ещё не выставлен или аннулирован. */
  invoice: InvoiceDto | null
  items: OrderItem[]
}
