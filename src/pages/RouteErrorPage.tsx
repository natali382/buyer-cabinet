import { isRouteErrorResponse, useRouteError } from 'react-router'
import { Button, ButtonLink, Card, RefreshIcon, StateMessage } from '@/components/ui'

/** Показывается, если при отрисовке страницы что-то упало — вместо белого экрана. */
export function RouteErrorPage() {
  const error = useRouteError()
  const details = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : undefined

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <Card>
        <StateMessage
          kind="error"
          title="Что-то пошло не так"
          description={
            <>
              Попробуйте обновить страницу.
              {import.meta.env.DEV && details && (
                <code className="mt-3 block text-xs break-all">{details}</code>
              )}
            </>
          }
          action={
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => window.location.reload()}>
                <RefreshIcon width={16} height={16} />
                Обновить
              </Button>
              <ButtonLink to="/orders">К заказам</ButtonLink>
            </div>
          }
        />
      </Card>
    </div>
  )
}
