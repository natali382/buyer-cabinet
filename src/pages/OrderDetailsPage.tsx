import { useParams } from 'react-router'
import { Card, PageHeader, StateMessage } from '@/components/ui'
import { useDocumentTitle } from '@/lib/useDocumentTitle'

export function OrderDetailsPage() {
  const { orderId = '' } = useParams()
  useDocumentTitle(`Заказ ${orderId}`)

  return (
    <>
      <PageHeader title={`Заказ ${orderId}`} back={{ to: '/orders', label: 'Все заказы' }} />
      <Card>
        <StateMessage
          title="Карточка заказа"
          description="Состав, сумма, адрес доставки и история статусов."
        />
      </Card>
    </>
  )
}
