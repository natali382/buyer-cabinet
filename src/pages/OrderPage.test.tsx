import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import dto from '../../public/data/order.json'
import { OrderPage } from './OrderPage'

function renderPage(url = '/') {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const router = createMemoryRouter([{ path: '/', element: <OrderPage /> }], {
    initialEntries: [url],
  })
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  )
}

const text = (el: Element) => el.textContent!.replace(/\s/g, ' ')

describe('OrderPage', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify(dto)))
  })
  afterEach(() => vi.restoreAllMocks())

  it('показывает номер заявки, итог и рабочую ссылку на счёт', async () => {
    renderPage()
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Подбираем товары' }),
    ).toBeInTheDocument()
    expect(screen.getAllByText(/853933/).length).toBeGreaterThan(0)
    expect(
      screen.getAllByText((_, el) => el?.tagName === 'P' && text(el) === '131 786 ₽'),
    ).not.toHaveLength(0)

    const link = screen.getAllByRole('link', { name: /Скачать счёт/ })[0]
    expect(link).toHaveAttribute('href', '/materials/invoice-demo.pdf')
    expect(link).toHaveAttribute('download', 'invoice-demo.pdf')
  })

  it('неподобранная позиция не выглядит бесплатной', async () => {
    renderPage()
    const row = (await screen.findByText('Тройник DN160/110 45°')).closest('li')!
    expect(within(row).getByText('Ищем у поставщиков')).toBeInTheDocument()
    expect(text(row)).not.toMatch(/\b0 ₽/)
    expect(within(row).getByText('уточняется')).toBeInTheDocument()
    expect(screen.getByText(/Сумма может вырасти/)).toBeInTheDocument()
  })

  it('демо-состояние из адреса: «Нужна оплата» просит действие покупателя', async () => {
    renderPage('/?state=offer_ready')
    expect(await screen.findByText('Нужно ваше действие')).toBeInTheDocument()
  })

  it('ненайденная позиция не выглядит ошибкой: жёлтая, без красного, с объяснением', async () => {
    renderPage('/?state=offer_ready')
    const row = (await screen.findByText('Тройник DN160/110 45°')).closest('li')!
    expect(within(row).getByText('Не нашли у поставщиков')).toBeInTheDocument()
    expect(within(row).getByText(/платить за неё не нужно/)).toBeInTheDocument()
    expect(row.outerHTML).not.toMatch(/pink|danger/)
    expect(text(row)).not.toMatch(/\b0 ₽/)
  })

  it('«Получена»: нет ссылки на неподобранную позицию — не подобрано ничего', async () => {
    renderPage('/?state=received')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Заявка получена' }),
    ).toBeInTheDocument()
    expect(screen.queryByText(/Показать (не)/)).not.toBeInTheDocument()
    expect(screen.queryByText('Ищем у поставщиков')).not.toBeInTheDocument()
    expect(screen.getAllByText('Ждёт подбора')).toHaveLength(10)
  })

  it('«Подбор»: ссылка ведёт к неподобранной позиции', async () => {
    renderPage()
    const link = await screen.findByRole('link', { name: /Показать неподобранную позицию/ })
    expect(link).toHaveAttribute('href', '#item-10')
  })

  it('демо-полоска: стрелки и список переключают этап', async () => {
    renderPage()
    await screen.findByRole('heading', { level: 1, name: 'Подбираем товары' })
    fireEvent.click(screen.getByRole('button', { name: 'Следующее состояние' }))
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Предложение готово' }),
    ).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('Состояние заявки'), { target: { value: 'received' } })
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Заявка получена' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Предыдущее состояние' })).toBeDisabled()
  })

  it('«Отменена»: поиск позиции остановлен, а не «ищем»', async () => {
    renderPage('/?state=cancelled')
    const row = (await screen.findByText('Тройник DN160/110 45°')).closest('li')!
    expect(within(row).getByText('Поиск остановлен')).toBeInTheDocument()
    expect(screen.queryByText('Ищем у поставщиков')).not.toBeInTheDocument()
  })

  it('иконка копирует номер заявки и подтверждает это', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    renderPage()
    fireEvent.click(await screen.findByRole('button', { name: 'Скопировать номер заявки' }))
    expect(writeText).toHaveBeenCalledWith('853933')
    expect(await screen.findByText('Скопировано')).toBeInTheDocument()
  })
})
