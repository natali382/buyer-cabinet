import { cn } from '@/lib/cn'

type Variant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

export interface ButtonStyleProps {
  variant?: Variant
  size?: Size
}

const variants: Record<Variant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-pop',
  accent: 'bg-sun-300 text-ink hover:bg-sun-200',
  secondary: 'bg-surface text-ink ring-1 ring-inset ring-line hover:bg-brand-50',
  ghost: 'text-ink hover:bg-brand-50',
  danger: 'bg-pink-100 text-pink-700 hover:bg-pink-300/50',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-13 px-6 text-base gap-2',
}

export function buttonClasses({ variant = 'primary', size = 'md' }: ButtonStyleProps = {}): string {
  return cn(
    'inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap transition',
    'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
  )
}
