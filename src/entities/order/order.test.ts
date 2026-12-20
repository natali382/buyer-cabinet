import { describe, expect, it } from 'vitest'
import dto from '../../../public/data/order.json'
import { formatKopecks } from '@/lib/format'
import { toOrder } from './mapper'
import { applyScenario, SCENARIOS } from './scenarios'
import { getPaymentView, getStageView, getStepState } from './status'
import { calculateTotals } from './totals'
import type { OrderDto } from './types'

const raw = dto as OrderDto
const order = toOrder(raw)
const nbsp = (s: string) => s.replace(/\s/g, ' ')

describe('учебные данные', () => {
  it('итог по строкам совпадает с итогом заявки и ТЗ (131 786 ₽)', () => {
    const totals = calculateTotals(applyScenario(order, 'matching').items)
    expect(totals.pricedKopecks).toBe(raw.totalKopecks)
    expect(nbsp(formatKopecks(totals.pricedKopecks))).toBe('131 786 ₽')
  })

  it('сумма каждой строки = цена × количество', () => {
    for (const item of order.items.filter((i) => i.status === 'matched')) {
      expect(item.lineTotalKopecks).toBe(item.unitPriceKopecks! * item.quantity)
    }
  })

  it('9 из 10 позиций подобраны, итог не окончательный', () => {
    const totals = calculateTotals(applyScenario(order, 'matching').items)
    expect(totals).toMatchObject({
      matchedCount: 9,
      pendingCount: 1,
      totalCount: 10,
      isFinal: false,
    })
  })
})

describe('демо-состояния', () => {
  it('«Получена»: нет цен и счёта', () => {
    const o = applyScenario(order, 'received')
    expect(calculateTotals(o.items).pricedKopecks).toBe(0)
    expect(o.items.every((i) => i.status === 'pending')).toBe(true)
    expect(o.invoice).toBeNull()
  })

  it('после подбора неподобранная позиция становится «нет у поставщиков», сумма не меняется', () => {
    const o = applyScenario(order, 'offer_ready')
    const totals = calculateTotals(o.items)
    expect(totals.unavailableCount).toBe(1)
    expect(totals.isFinal).toBe(true)
    expect(totals.pricedKopecks).toBe(raw.totalKopecks)
  })

  it('действие покупателя требуется только на этапе согласования и оплаты', () => {
    for (const { id } of SCENARIOS) {
      const o = applyScenario(order, id)
      const view = getStageView(o, calculateTotals(o.items))
      expect(view.action !== null).toBe(id === 'offer_ready')
    }
  })

  it('оплата и обработка — независимые оси', () => {
    expect(applyScenario(order, 'matching').payment).toBe('awaiting')
    expect(applyScenario(order, 'assembling').payment).toBe('paid')
    expect(applyScenario(order, 'cancelled').payment).toBe('not_required')
  })
})

describe('шкала этапов', () => {
  it('пройденные, текущий и будущие этапы', () => {
    expect(getStepState('received', 'matching')).toBe('done')
    expect(getStepState('matching', 'matching')).toBe('current')
    expect(getStepState('offer_ready', 'matching')).toBe('upcoming')
    expect(getStepState('completed', 'completed')).toBe('done')
    expect(getStepState('received', 'cancelled')).toBe('done')
    expect(getStepState('matching', 'cancelled')).toBe('upcoming')
  })
})

describe('formatKopecks', () => {
  it('показывает копейки только когда они есть', () => {
    expect(nbsp(formatKopecks(203800))).toBe('2 038 ₽')
    expect(nbsp(formatKopecks(12350))).toBe('123,50 ₽')
  })
})

describe('оплата глазами покупателя', () => {
  it('во время подбора не просим оплату, на согласовании — просим', () => {
    const view = (id: 'matching' | 'offer_ready') => {
      const o = applyScenario(order, id)
      return getPaymentView(o.payment, calculateTotals(o.items), o.stage)
    }
    expect(view('matching')).toMatchObject({ label: 'Не оплачено', tone: 'neutral' })
    expect(view('offer_ready')).toMatchObject({ label: 'Ожидает оплаты', tone: 'warning' })
  })
})

describe('toOrder', () => {
  it('учебные данные — этап «Подбор», счёт не оплачен', () => {
    expect(order.stage).toBe('matching')
    expect(order.payment).toBe('awaiting')
  })

  it('битые данные дают понятную ошибку, а не пустую страницу', () => {
    expect(() => toOrder({} as OrderDto)).toThrow('Неожиданный формат данных заявки')
  })
})
