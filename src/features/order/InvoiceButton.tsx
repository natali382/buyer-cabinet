import type { InvoiceDto } from '@/entities/order/types'
import { buttonClasses } from '@/components/ui'
import { cn } from '@/lib/cn'

interface InvoiceButtonProps {
  invoice: InvoiceDto | null
  className?: string
  compact?: boolean
  /** Заявка отменена: счёт не «пока недоступен», а аннулирован. */
  cancelled?: boolean
}

function DownloadIcon() {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  )
}

/** Настоящая ссылка на PDF с атрибутом download — работает без JS и в любом браузере. */
export function InvoiceButton({
  invoice,
  className,
  compact = false,
  cancelled = false,
}: InvoiceButtonProps) {
  if (!invoice) {
    return (
      <button
        type="button"
        disabled
        className={cn(buttonClasses({ variant: 'secondary' }), 'w-full', className)}
      >
        <DownloadIcon />
        {cancelled ? 'Счёт аннулирован' : 'Счёт пока недоступен'}
      </button>
    )
  }

  const href = `${import.meta.env.BASE_URL}${invoice.url.replace(/^\//, '')}`

  return (
    <a
      href={href}
      download={invoice.filename}
      className={cn(
        buttonClasses({ variant: 'primary', size: 'md' }),
        !compact && 'w-full',
        className,
      )}
    >
      <DownloadIcon />
      {compact ? 'Счёт PDF' : 'Скачать счёт PDF'}
    </a>
  )
}
