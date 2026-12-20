import { useEffect, useState } from 'react'
import { CheckIcon, CopyIcon } from '@/components/ui'
import { cn } from '@/lib/cn'

/**
 * Иконка «скопировать номер заявки» — номер нужен, когда звонишь или пишешь менеджеру.
 * После нажатия иконка на 2 секунды меняется на галочку с подписью «Скопировано»;
 * для экранных дикторов то же сообщение озвучивается через aria-live.
 */
export function CopyNumberButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
    } catch {
      // Буфер обмена недоступен (например, не HTTPS) — номер и так виден на странице
    }
  }

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={copy}
        title="Скопировать номер заявки"
        aria-label="Скопировать номер заявки"
        className={cn(
          'grid size-7 place-items-center rounded-md transition-colors',
          copied ? 'text-mint-700' : 'text-muted hover:bg-brand-50 hover:text-brand-700',
        )}
      >
        {copied ? (
          <CheckIcon width={16} height={16} strokeWidth={2.25} />
        ) : (
          <CopyIcon width={16} height={16} />
        )}
      </button>
      {/* Подсказка всплывает над иконкой и не сдвигает строку */}
      <span
        aria-live="polite"
        className={cn(
          'bg-ink pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap text-white transition-opacity',
          copied ? 'opacity-100' : 'opacity-0',
        )}
      >
        {copied ? 'Скопировано' : ''}
      </span>
    </span>
  )
}
