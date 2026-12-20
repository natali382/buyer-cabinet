import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { Button, Card, RefreshIcon, Skeleton, StateMessage } from '@/components/ui'
import { useOrder } from '@/entities/order/api'
import {
  applyScenario,
  DEFAULT_SCENARIO,
  isScenarioId,
  type ScenarioId,
} from '@/entities/order/scenarios'
import { getPaymentView, getStageView } from '@/entities/order/status'
import { calculateTotals } from '@/entities/order/totals'
import { DemoSwitcher } from '@/features/order/DemoSwitcher'
import { ItemsList } from '@/features/order/ItemsList'
import { MobileActionBar } from '@/features/order/MobileActionBar'
import { OrderHero } from '@/features/order/OrderHero'
import { OrderSummary } from '@/features/order/OrderSummary'
import { PayerCard } from '@/features/order/PayerCard'
import { StatusTrack } from '@/features/order/StatusTrack'
import { plural } from '@/lib/format'
import { useDocumentTitle } from '@/lib/useDocumentTitle'

/** Демо-состояние хранится в адресе (?state=…), чтобы любой вариант можно было открыть по ссылке. */
function useScenario(): [ScenarioId, (id: ScenarioId) => void] {
  const [params, setParams] = useSearchParams()
  const raw = params.get('state')
  const scenario = isScenarioId(raw) ? raw : DEFAULT_SCENARIO

  const setScenario = (id: ScenarioId) =>
    setParams(id === DEFAULT_SCENARIO ? {} : { state: id }, {
      replace: true,
      preventScrollReset: true,
    })

  return [scenario, setScenario]
}

export function OrderPage() {
  const { data, isPending, isError, refetch } = useOrder()
  const [scenario, setScenario] = useScenario()

  const order = useMemo(() => (data ? applyScenario(data, scenario) : null), [data, scenario])
  useDocumentTitle(order ? `Заявка № ${order.number}` : 'Заявка')

  if (isPending) return <OrderSkeleton />

  if (isError || !order) {
    return (
      <Card>
        <StateMessage
          kind="error"
          title="Не удалось загрузить заявку"
          description="Проверьте подключение к интернету и попробуйте ещё раз."
          action={
            <Button variant="secondary" onClick={() => refetch()}>
              <RefreshIcon width={16} height={16} />
              Повторить
            </Button>
          }
        />
      </Card>
    )
  }

  const totals = calculateTotals(order.items)
  const stageView = getStageView(order, totals)
  const paymentView = getPaymentView(order.payment, totals, order.stage)
  const itemsLabel = `${totals.totalCount} ${plural(totals.totalCount, ['позиция', 'позиции', 'позиций'])}`

  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-5">
      <DemoSwitcher value={scenario} onChange={setScenario} />

      <OrderHero
        number={order.number}
        itemsLabel={itemsLabel}
        stage={order.stage}
        view={stageView}
        paymentView={paymentView}
      />

      <StatusTrack stage={order.stage} payment={order.payment} paymentView={paymentView} />

      {/* На компьютере: товары слева, итог и реквизиты справа. На телефоне: итог → товары → реквизиты. */}
      <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="lg:sticky lg:top-[8.5rem] lg:col-start-2 lg:row-start-1">
          <OrderSummary
            stage={order.stage}
            totals={totals}
            items={order.items}
            invoice={order.invoice}
            paymentView={paymentView}
          />
          <div className="mt-4 hidden sm:mt-5 lg:block">
            <PayerCard payer={order.payer} />
          </div>
        </div>
        <div className="lg:col-start-1 lg:row-start-1">
          <ItemsList items={order.items} stage={order.stage} />
        </div>
        <div className="lg:hidden">
          <PayerCard payer={order.payer} />
        </div>
      </div>

      <MobileActionBar totals={totals} invoice={order.invoice} />
    </div>
  )
}

function OrderSkeleton() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Загружаем заявку">
      <Skeleton className="rounded-card h-24" />
      <Skeleton className="rounded-card h-48" />
      <Skeleton className="rounded-card h-32" />
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <Skeleton className="rounded-card h-96" />
        <Skeleton className="rounded-card h-72" />
      </div>
    </div>
  )
}
