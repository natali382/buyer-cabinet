import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { OrdersPage } from '@/pages/OrdersPage'
import { AppLayout } from './AppLayout'

describe('AppLayout', () => {
  it('отрисовывает навигацию и страницу заказов', () => {
    const router = createMemoryRouter(
      [{ element: <AppLayout />, children: [{ path: '/orders', element: <OrdersPage /> }] }],
      { initialEntries: ['/orders'] },
    )
    render(<RouterProvider router={router} />)

    expect(screen.getByRole('heading', { level: 1, name: 'Мои заказы' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Заказы' })[0]).toHaveAttribute(
      'aria-current',
      'page',
    )
  })
})
