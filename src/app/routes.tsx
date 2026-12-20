import { Navigate, useLocation, type RouteObject } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { OrderPage } from '@/pages/OrderPage'
import { RouteErrorPage } from '@/pages/RouteErrorPage'

// Ссылку вида /buyer/index.html (так её часто копируют с хостинга) ведём на главную,
// сохраняя ?state=…, чтобы она не попадала на «Страница не найдена».
function IndexHtmlRedirect() {
  const { search, hash } = useLocation()
  return <Navigate to={{ pathname: '/', search, hash }} replace />
}

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <OrderPage /> },
      { path: 'index.html', element: <IndexHtmlRedirect /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
