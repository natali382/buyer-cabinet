import { describe, expect, it } from 'vitest'
import { formatPrice, plural } from './format'

describe('formatPrice', () => {
  it('форматирует рубли без копеек с неразрывными пробелами', () => {
    expect(formatPrice(12490).replace(/\s/g, ' ')).toBe('12 490 ₽')
  })
})

describe('plural', () => {
  const forms: [string, string, string] = ['товар', 'товара', 'товаров']

  it.each([
    [1, 'товар'],
    [2, 'товара'],
    [5, 'товаров'],
    [11, 'товаров'],
    [12, 'товаров'],
    [21, 'товар'],
    [22, 'товара'],
    [111, 'товаров'],
  ])('%i → %s', (count, expected) => {
    expect(plural(count, forms)).toBe(expected)
  })
})
