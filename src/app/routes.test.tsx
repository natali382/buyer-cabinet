import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import dto from '../../public/data/order.json'
import { routes } from './routes'

function renderAt(url: string) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  )
  return router
}

describe('routes', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify(dto)))
  })
  afterEach(() => vi.restoreAllMocks())

  it('index.html открывает заявку и сохраняет демо-состояние', async () => {
    const router = renderAt('/index.html?state=offer_ready')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Предложение готово' }),
    ).toBeTruthy()
    expect(router.state.location.pathname).toBe('/')
    expect(router.state.location.search).toBe('?state=offer_ready')
  })

  it('неизвестный адрес показывает страницу «не найдена»', async () => {
    renderAt('/nope')
    expect(await screen.findByText(/не найдена/i)).toBeTruthy()
  })
})
