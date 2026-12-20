import type { StageView } from '@/entities/order/status'
import type { Stage } from '@/entities/order/types'
import { AlertIcon, CheckIcon } from '@/components/ui'
import { cn } from '@/lib/cn'

interface OrderHeroProps {
  number: string
  itemsLabel: string
  stage: Stage
  view: StageView
}

/** Первый экран: номер заявки, что происходит сейчас, нужно ли действие и что дальше. */
export function OrderHero({ number, itemsLabel, stage, view }: OrderHeroProps) {
  const cancelled = stage === 'cancelled'

  return (
    <section
      aria-labelledby="order-status"
      className={cn(
        'relative isolate overflow-hidden rounded-[2rem] px-5 pt-6 pb-6 text-white sm:px-8 sm:pt-8 sm:pb-8',
        cancelled ? 'bg-stone-700' : 'bg-brand-600',
      )}
    >
      {!cancelled && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-20 -right-16 size-64 rounded-full bg-pink-500 opacity-70 blur-3xl" />
          <div className="bg-sun-300 absolute -right-10 -bottom-24 hidden size-48 rounded-full sm:block" />
          <div className="bg-mint-300 absolute top-8 right-10 hidden size-14 rotate-12 rounded-2xl md:block" />
        </div>
      )}

      <p className="text-sm font-semibold text-white/75">
        Заявка <span className="text-white">№&nbsp;{number}</span> · {itemsLabel}
      </p>
      <h1 id="order-status" className="mt-2 text-3xl leading-tight font-semibold sm:text-4xl">
        {view.title}
      </h1>
      <p className="mt-3 max-w-xl text-white/85 sm:text-lg">{view.description}</p>

      <div className="mt-6 grid gap-3 md:max-w-2xl md:grid-cols-2">
        {view.action ? (
          <div className="bg-sun-300 text-ink rounded-2xl p-4">
            <div className="flex items-center gap-2 text-sm font-bold">
              <AlertIcon width={18} height={18} />
              Нужно ваше действие
            </div>
            <p className="mt-1 font-semibold">{view.action.title}</p>
            <p className="text-ink/75 mt-1 text-sm">{view.action.text}</p>
          </div>
        ) : (
          <div className="rounded-2xl bg-white/12 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-sm font-bold">
              <CheckIcon width={18} height={18} />
              {cancelled || stage === 'completed'
                ? 'Действий не требуется'
                : 'От вас пока ничего не нужно'}
            </div>
            <p className="mt-1 text-sm text-white/80">
              {cancelled || stage === 'completed'
                ? 'Заявка закрыта.'
                : 'Мы работаем над заявкой и сообщим, когда понадобится ваше участие.'}
            </p>
          </div>
        )}

        {view.next && (
          <div className="rounded-2xl bg-white/12 p-4 backdrop-blur-sm">
            <div className="text-sm font-bold">Что дальше</div>
            <p className="mt-1 text-sm text-white/80">{view.next}</p>
          </div>
        )}
      </div>
    </section>
  )
}
