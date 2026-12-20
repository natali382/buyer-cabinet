import { cn } from '@/lib/cn'

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn('bg-brand-100 animate-pulse rounded-lg', className)} aria-hidden="true" />
  )
}
