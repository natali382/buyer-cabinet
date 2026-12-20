import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { AlertIcon } from './icons'
import { EmptyBoxIllustration } from './Illustration'

interface StateMessageProps {
  kind?: 'empty' | 'error'
  title: string
  description?: ReactNode
  action?: ReactNode
  /** Своя иконка или иллюстрация вместо стандартной. */
  icon?: ReactNode
  className?: string
}

/** Пустое состояние или ошибка: картинка, заголовок, пояснение и действие. */
export function StateMessage({
  kind = 'empty',
  title,
  description,
  action,
  icon,
  className,
}: StateMessageProps) {
  return (
    <div
      role={kind === 'error' ? 'alert' : undefined}
      className={cn('flex flex-col items-center px-6 py-12 text-center', className)}
    >
      <div className="mb-5">
        {icon ??
          (kind === 'error' ? (
            <span className="grid size-16 rotate-6 place-items-center rounded-3xl bg-pink-100 text-pink-700">
              <AlertIcon width={30} height={30} />
            </span>
          ) : (
            <EmptyBoxIllustration className="h-28 w-auto" />
          ))}
      </div>
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && <p className="text-muted mt-2 max-w-sm text-sm">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
