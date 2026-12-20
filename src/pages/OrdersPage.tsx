import {
  BoxIcon,
  Card,
  CheckIcon,
  ClockIcon,
  HeroBanner,
  StateMessage,
  Tile,
  TruckIcon,
} from '@/components/ui'
import { useDocumentTitle } from '@/lib/useDocumentTitle'

export function OrdersPage() {
  useDocumentTitle('Мои заказы')

  return (
    <div className="grid gap-5 sm:gap-6">
      <HeroBanner
        eyebrow="Мои заказы"
        title="Привет! Вот что с вашими покупками"
        description="Статусы, доставка и история заказов — всё в одном месте."
      />

      {/* Счётчики по статусам. Значения появятся после подключения данных. */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <Tile tone="sun" icon={<ClockIcon />} label="Оформлены" />
        <Tile tone="sky" icon={<TruckIcon />} label="В пути" />
        <Tile tone="pink" icon={<BoxIcon />} label="Ждут в пункте" />
        <Tile tone="mint" icon={<CheckIcon />} label="Получены" />
      </div>

      <Card>
        <StateMessage
          title="Здесь появятся ваши заказы"
          description="Список заказов подключим к учебным данным из задания."
        />
      </Card>
    </div>
  )
}
