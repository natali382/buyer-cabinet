const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const dateTimeFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
})

const kopecksFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/**
 * Деньги в данных хранятся в копейках.
 * 13178600 → «131 786 ₽»; 12350 → «123,50 ₽» (копейки показываем, только если они есть).
 */
export function formatKopecks(kopecks: number): string {
  return kopecks % 100 === 0
    ? priceFormatter.format(kopecks / 100)
    : kopecksFormatter.format(kopecks / 100)
}

/** 12490 → «12 490 ₽» */
export function formatPrice(value: number): string {
  return priceFormatter.format(value)
}

/** ISO-строка или Date → «20 декабря 2026 г.» */
export function formatDate(value: string | Date): string {
  return dateFormatter.format(new Date(value))
}

/** ISO-строка или Date → «20 декабря, 14:05» */
export function formatDateTime(value: string | Date): string {
  return dateTimeFormatter.format(new Date(value))
}

/** Склонение: plural(3, ['товар', 'товара', 'товаров']) → «товара» */
export function plural(count: number, forms: [one: string, few: string, many: string]): string {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1]
  return forms[2]
}
