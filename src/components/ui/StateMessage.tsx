import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { AlertIcon, BoxIcon } from './icons'

interface StateMessageProps {
  kind?: 'empty' | 'error'
  title: string
  description?: ReactNode
  action?: ReactNode
  icon?: ReactNode
  className?: string
}

/** Пустое состояние или ошибка: иконка, заголовок, пояснение и действие. */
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
      <div
        className={cn(
          'mb-4 grid size-12 place-items-center rounded-xl',
          kind === 'error' ? 'bg-pink-100 text-pink-700' : 'bg-brand-50 text-brand-600',
        )}
      >
        {icon ??
          (kind === 'error' ? (
            <AlertIcon width={24} height={24} />
          ) : (
            <BoxIcon width={24} height={24} />
          ))}
      </div>
      <h2 className="text-base font-semibold">{title}</h2>
      {description && <p className="text-muted mt-1 max-w-sm text-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
