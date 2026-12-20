import {
  Badge,
  BoxIcon,
  Button,
  Card,
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  PageHeader,
  SearchIcon,
  Skeleton,
  StateMessage,
  Tile,
  TruckIcon,
  type BadgeTone,
} from '@/components/ui'
import { formatPrice } from '@/lib/format'
import { useDocumentTitle } from '@/lib/useDocumentTitle'

const tones: BadgeTone[] = ['neutral', 'brand', 'info', 'success', 'warning', 'danger', 'accent']

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-4 text-base font-semibold">{title}</h2>
      {children}
    </Card>
  )
}

/** Витрина компонентов (/ui). В навигации её нет — служебная страница для разработки. */
export function UiKitPage() {
  useDocumentTitle('UI-кит')

  return (
    <>
      <PageHeader title="UI-кит" description="Базовые компоненты и токены проекта" />
      <div className="grid gap-5">
        <Section title="Пример карточки заказа (данные-заглушки)">
          <a
            href="#"
            className="group border-line hover:border-brand-300 flex items-center gap-4 rounded-2xl border p-4 transition"
          >
            <div className="flex -space-x-3">
              {['bg-sun-300', 'bg-pink-300', 'bg-sky-300'].map((bg) => (
                <span
                  key={bg}
                  className={`${bg} ring-surface grid size-12 place-items-center rounded-2xl ring-4`}
                >
                  <BoxIcon />
                </span>
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display font-semibold">№ 1024</span>
                <Badge tone="info" dot>
                  В пути
                </Badge>
              </div>
              <div className="text-muted mt-1 text-sm">3 товара · доставка 24 декабря</div>
            </div>
            <div className="font-display hidden font-semibold sm:block">{formatPrice(12490)}</div>
            <ChevronRightIcon className="text-muted group-hover:text-brand-600 transition" />
          </a>
        </Section>

        <Section title="Плитки-счётчики">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Tile tone="sun" icon={<ClockIcon />} label="Оформлены" value={2} />
            <Tile tone="sky" icon={<TruckIcon />} label="В пути" value={1} />
            <Tile tone="pink" icon={<BoxIcon />} label="Ждут в пункте" value={1} />
            <Tile tone="mint" icon={<CheckIcon />} label="Получены" />
          </div>
        </Section>

        <Section title="Кнопки">
          <div className="flex flex-wrap gap-2">
            <Button>Основная</Button>
            <Button variant="accent">Акцентная</Button>
            <Button variant="secondary">Вторичная</Button>
            <Button variant="ghost">Текстовая</Button>
            <Button variant="danger">Отменить заказ</Button>
            <Button size="sm" variant="secondary">
              <SearchIcon width={16} height={16} />
              Маленькая
            </Button>
            <Button disabled>Недоступна</Button>
          </div>
        </Section>

        <Section title="Бейджи статусов">
          <div className="flex flex-wrap gap-2">
            {tones.map((tone) => (
              <Badge key={tone} tone={tone} dot>
                {tone}
              </Badge>
            ))}
          </div>
        </Section>

        <Section title="Скелетон">
          <div className="space-y-3">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </Section>

        <div className="grid gap-5 sm:grid-cols-2">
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
