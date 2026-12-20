import { plural } from '@/lib/format'
import type { Order, PaymentState, Stage } from './types'
import type { OrderTotals } from './totals'

/** Основная цепочка этапов (без отмены). Порядок важен — по нему строится шкала. */
export const STAGE_FLOW: Exclude<Stage, 'cancelled'>[] = [
  'received',
  'matching',
  'offer_ready',
  'assembling',
  'shipped',
  'completed',
]

/** Короткие подписи для шкалы этапов. */
export const STAGE_LABELS: Record<Stage, string> = {
  received: 'Заявка получена',
  matching: 'Подбор товаров',
  offer_ready: 'Согласование и оплата',
  assembling: 'Сборка заказа',
  shipped: 'Доставка',
  completed: 'Выполнена',
  cancelled: 'Отменена',
}

export type Tone = 'neutral' | 'brand' | 'info' | 'success' | 'warning' | 'danger'

export interface PaymentView {
  label: string
  hint: string
  tone: Tone
}

export function getPaymentView(
  payment: PaymentState,
  totals: OrderTotals,
  stage: Stage,
): PaymentView {
  switch (payment) {
    case 'not_issued':
      return {
        label: 'Счёт ещё не выставлен',
        hint: 'Выставим, когда подберём товары и посчитаем стоимость.',
        tone: 'neutral',
      }
    case 'awaiting':
      // Пока идёт подбор, оплату не просим: счёт можно скачать заранее, но «ждёт оплаты»
      // рядом с «от вас ничего не нужно» было бы противоречием.
      if (stage === 'received' || stage === 'matching') {
        return {
          label: 'Не оплачено',
          hint: `Счёт на ${totals.matchedCount} подобранных ${plural(totals.matchedCount, ['позицию', 'позиции', 'позиций'])} уже можно скачать, например для бухгалтерии. Оплатить попросим, когда согласуем итог.`,
          tone: 'neutral',
        }
      }
      return {
        label: 'Ожидает оплаты',
        hint: 'Счёт выставлен на итоговую сумму.',
        tone: 'warning',
      }
    case 'paid':
      return { label: 'Оплачено', hint: 'Оплата получена, спасибо!', tone: 'success' }
    case 'not_required':
      return {
        label: 'Оплата не требуется',
        hint: 'Заявка отменена, счёт аннулирован.',
        tone: 'neutral',
      }
  }
}

export interface StageView {
  /** Заголовок: что происходит сейчас. */
  title: string
  description: string
  /** Что будет дальше. null — дальше ничего не будет (финал). */
  next: string | null
  /** Если нужно действие покупателя — что именно сделать. */
  action: { title: string; text: string } | null
}

const itemsWord = (n: number) => plural(n, ['позиция', 'позиции', 'позиций'])

export function getStageView(order: Order, totals: OrderTotals): StageView {
  const pendingNames = order.items.filter((i) => i.status === 'pending').map((i) => i.clientName)
  const unavailable = order.items.filter((i) => i.status === 'unavailable')

  switch (order.stage) {
    case 'received':
      return {
        title: 'Заявка получена',
        description: `Мы получили вашу заявку: ${totals.totalCount} ${itemsWord(totals.totalCount)}. Менеджер скоро возьмёт её в работу.`,
        next: 'Подберём товары у поставщиков и посчитаем стоимость.',
        action: null,
      }
    case 'matching':
      return {
        title: 'Подбираем товары',
        description:
          `Подобрали ${totals.matchedCount} из ${totals.totalCount} ${itemsWord(totals.totalCount)}. ${
            pendingNames.length > 0 ? `Ещё ищем: ${pendingNames.join(', ')}.` : ''
          }`.trim(),
        next: 'Когда подберём всё, предложение будет готово к согласованию. Если сумма изменится, обновим счёт.',
        action: null,
      }
    case 'offer_ready':
      return {
        title: 'Предложение готово',
        description:
          unavailable.length > 0
            ? `Подобрали ${totals.matchedCount} из ${totals.totalCount} ${itemsWord(totals.totalCount)}. Не нашли у поставщиков: ${unavailable.map((i) => i.clientName).join(', ')} — в счёт не ${unavailable.length > 1 ? 'входят' : 'входит'}.`
            : 'Подобрали все позиции заявки. Итоговая сумма окончательная.',
        next: 'После оплаты начнём собирать заказ.',
        action: {
          title: 'Проверьте позиции и оплатите счёт',
          text: 'Оплатите по реквизитам из счёта. Если какая-то замена не подходит — до оплаты ответьте на письмо с предложением, и мы его поправим.',
        },
      }
    case 'assembling':
      return {
        title: 'Собираем заказ',
        description: 'Оплата получена. Комплектуем товары на складе поставщика.',
        next: 'Отгрузим в сроки, указанные у каждой позиции, и пришлём данные доставки.',
        action: null,
      }
    case 'shipped':
      return {
        title: 'Заказ в доставке',
        description: 'Товары отгружены и переданы в доставку.',
        next: 'Проверьте комплектность при получении.',
        action: null,
      }
    case 'completed':
      return {
        title: 'Заказ выполнен',
        description: 'Все подобранные товары доставлены. Спасибо, что выбрали нас!',
        next: null,
        action: null,
      }
    case 'cancelled':
      return {
        title: 'Заявка отменена',
        description: 'Работа по заявке остановлена. Счёт аннулирован, оплачивать его не нужно.',
        next: null,
        action: null,
      }
  }
}

/** Состояние этапа на шкале относительно текущего. */
export type StepState = 'done' | 'current' | 'upcoming'

export function getStepState(step: Stage, current: Stage): StepState {
  // Учебная заявка отменена во время подбора: получение пройдено, дальше процесс остановлен
  if (current === 'cancelled') return step === 'received' ? 'done' : 'upcoming'
  const stepIndex = STAGE_FLOW.indexOf(step as (typeof STAGE_FLOW)[number])
  const currentIndex = STAGE_FLOW.indexOf(current)
  if (current === 'completed' && step === 'completed') return 'done'
  if (stepIndex < currentIndex) return 'done'
  if (stepIndex === currentIndex) return 'current'
  return 'upcoming'
}
