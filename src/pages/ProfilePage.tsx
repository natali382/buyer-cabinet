import { Card, PageHeader, StateMessage, UserIcon } from '@/components/ui'
import { useDocumentTitle } from '@/lib/useDocumentTitle'

export function ProfilePage() {
  useDocumentTitle('Профиль')

  return (
    <>
      <PageHeader title="Профиль" description="Контактные данные и адреса доставки" />
      <Card>
        <StateMessage icon={<UserIcon width={24} height={24} />} title="Данные покупателя" />
      </Card>
    </>
  )
}
