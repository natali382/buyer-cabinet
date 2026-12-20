import { Card, PageHeader, StateMessage } from '@/components/ui'
import { useDocumentTitle } from '@/lib/useDocumentTitle'

export function OrdersPage() {
  useDocumentTitle('Мои заказы')

  return (
    <>
      <PageHeader title="Мои заказы" description="История покупок и статусы доставки" />
      <Card>
        <StateMessage
          title="Здесь появятся ваши заказы"
          description="Список заказов подключим к учебным данным из задания."
        />
      </Card>
    </>
  )
}
