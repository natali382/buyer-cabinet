import type { ReactNode } from 'react'

interface HeroBannerProps {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
}

/** Яркий приветственный блок в начале страницы с декоративными фигурами. */
export function HeroBanner({ eyebrow, title, description, actions }: HeroBannerProps) {
  return (
    <section className="bg-brand-600 relative isolate overflow-hidden rounded-[2rem] px-6 pt-8 pb-14 text-white sm:px-10 sm:py-10 sm:pb-10">
      {/* декоративные фигуры */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-16 -right-10 size-56 rounded-full bg-pink-500 opacity-80 blur-2xl" />
        <div className="bg-sun-300 absolute -right-12 -bottom-20 size-32 rounded-full opacity-90 sm:right-20 sm:-bottom-24 sm:size-48" />
        <div className="bg-mint-300 absolute top-8 right-8 hidden size-16 rotate-12 rounded-2xl sm:block" />
        <div className="border-sun-300 absolute top-6 right-48 hidden size-10 rounded-full border-4 sm:block" />
      </div>

      {eyebrow && (
        <div className="mb-3 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide uppercase">
          {eyebrow}
        </div>
      )}
      <h1 className="max-w-lg text-3xl leading-tight font-semibold sm:text-4xl">{title}</h1>
      {description && (
        <p className="relative mt-3 max-w-sm text-white/85 sm:text-lg">{description}</p>
      )}
      {actions && <div className="mt-6 flex flex-wrap gap-2">{actions}</div>}
    </section>
  )
}
