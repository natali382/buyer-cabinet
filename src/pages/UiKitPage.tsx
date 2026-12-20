import {
  Badge,
  Button,
  Card,
  PageHeader,
  SearchIcon,
  Skeleton,
  StateMessage,
  type BadgeTone,
} from '@/components/ui'
import { useDocumentTitle } from '@/lib/useDocumentTitle'

const tones: BadgeTone[] = ['neutral', 'brand', 'info', 'success', 'warning', 'danger']

/** Витрина компонентов (/ui). В навигации её нет — служебная страница для разработки. */
export function UiKitPage() {
  useDocumentTitle('UI-кит')

  return (
    <>
      <PageHeader title="UI-кит" description="Базовые компоненты и токены проекта" />
      <div className="grid gap-6">
        <Card className="p-6">
          <h2 className="mb-4 font-semibold">Кнопки</h2>
          <div className="flex flex-wrap gap-2">
            <Button>Основная</Button>
            <Button variant="secondary">Вторичная</Button>
            <Button variant="ghost">Текстовая</Button>
            <Button variant="danger">Отменить заказ</Button>
            <Button size="sm" variant="secondary">
              <SearchIcon width={16} height={16} />
              Маленькая
            </Button>
            <Button disabled>Недоступна</Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="mb-4 font-semibold">Бейджи</h2>
          <div className="flex flex-wrap gap-2">
            {tones.map((tone) => (
              <Badge key={tone} tone={tone} dot>
                {tone}
              </Badge>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="mb-4 font-semibold">Скелетон</h2>
          <div className="space-y-3">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </Card>

        <div className="grid gap-6 sm:grid-cols-2">
          <Card>
            <StateMessage title="Пустое состояние" description="Когда данных пока нет." />
          </Card>
          <Card>
            <StateMessage
              kind="error"
              title="Ошибка"
              description="Когда запрос не удался."
              action={<Button variant="secondary">Повторить</Button>}
            />
          </Card>
        </div>
      </div>
    </>
  )
}
