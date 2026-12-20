import { AlertIcon, Badge, Card, CheckIcon } from '@/components/ui'
import type { PaymentView, StageView } from '@/entities/order/status'
import type { Stage } from '@/entities/order/types'
import { CopyNumberButton } from './CopyNumberButton'

interface OrderHeroProps {
  number: string
  itemsLabel: string
  stage: Stage
  view: StageView
  paymentView: PaymentView
}

/** Первый экран: номер заявки, что происходит сейчас, нужно ли действие и что дальше. */
export function OrderHero({ number, itemsLabel, stage, view, paymentView }: OrderHeroProps) {
  const closed = stage === 'cancelled' || stage === 'completed'

  return (
    <Card className="p-5 sm:p-6" aria-labelledby="order-status">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-muted flex flex-wrap items-center gap-x-1 text-sm">
          <span>
            Заявка <span className="text-ink font-semibold">№&nbsp;{number}</span>
          </span>
          <CopyNumberButton value={String(number)} />
          <span>· {itemsLabel}</span>
        </p>
        <span className="ml-auto">
          <Badge tone={paymentView.tone} dot>
            {paymentView.label}
          </Badge>
        </span>
      </div>

      <h1 id="order-status" className="mt-2 text-2xl font-bold sm:text-[1.75rem]">
        {view.title}
      </h1>
      <p className="text-muted mt-1.5 max-w-3xl">{view.description}</p>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {view.action ? (
          <div className="bg-sun-200 border-sun-300 rounded-lg border p-4">
            <div className="text-sun-800 flex items-center gap-2 text-sm font-bold">
              <AlertIcon width={18} height={18} />
              Нужно ваше действие
            </div>
            <p className="mt-1 font-semibold">{view.action.title}</p>
            <p className="text-ink/75 mt-1 text-sm">{view.action.text}</p>
          </div>
        ) : (
          <div className="bg-canvas rounded-lg p-4">
            <div className="flex items-center gap-2 text-sm font-bold">
              <CheckIcon width={18} height={18} className="text-mint-700" />
              {closed ? 'Действий не требуется' : 'От вас пока ничего не нужно'}
            </div>
            <p className="text-muted mt-1 text-sm">
              {closed
                ? 'Заявка закрыта.'
                : 'Мы работаем над заявкой и сообщим, когда понадобится ваше участие.'}
            </p>
          </div>
        )}

        {view.next && (
          <div className="bg-canvas rounded-lg p-4">
            <div className="text-sm font-bold">Что дальше</div>
            <p className="text-muted mt-1 text-sm">{view.next}</p>
          </div>
        )}
      </div>
    </Card>
  )
}
