import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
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
    expect(screen.getByText(/Сумма может вырасти/)).toBeInTheDocument()
  })

  it('демо-состояние из адреса: «Нужна оплата» просит действие покупателя', async () => {
    renderPage('/?state=offer_ready')
    expect(await screen.findByText('Нужно ваше действие')).toBeInTheDocument()
    expect(screen.getByText('Нет у поставщиков')).toBeInTheDocument()
  })
})
