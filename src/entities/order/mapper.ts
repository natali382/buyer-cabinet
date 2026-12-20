import type { Order, OrderDto } from './types'

/**
 * Перевод ответа API (DTO) в модель интерфейса. Единственное место, которое знает
 * формат данных учётной системы: если бэкенд поменяет поля, правится только этот файл.
 *
 * Этап выводим из счётчиков подбора, оплату — из статуса счёта.
 */
export function toOrder(dto: OrderDto): Order {
  if (!dto || !Array.isArray(dto.items) || !dto.number) {
    throw new Error('Неожиданный формат данных заявки')
  }

  const stage: Order['stage'] =
    dto.processedCount === 0
      ? 'received'
      : dto.processedCount < dto.totalCount
        ? 'matching'
        : dto.paymentStatus === 'paid'
          ? 'assembling'
          : 'offer_ready'

  return {
    number: dto.number,
    stage,
    payment: dto.paymentStatus === 'paid' ? 'paid' : 'awaiting',
    payer: dto.payer,
    invoice: dto.invoice,
    items: dto.items.map((item) => ({ ...item })),
  }
}
