import { ButtonLink, Card, StateMessage } from '@/components/ui'
import { useDocumentTitle } from '@/lib/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Страница не найдена')

  return (
    <Card>
      <StateMessage
        title="Страница не найдена"
        description="Возможно, ссылка устарела или в адресе опечатка."
        action={<ButtonLink to="/orders">К заказам</ButtonLink>}
      />
    </Card>
  )
}
