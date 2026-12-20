import { Link, Outlet, ScrollRestoration } from 'react-router'
import { BagIcon } from '@/components/ui'

export function AppLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="bg-ink sr-only z-50 rounded-lg px-3 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        К содержимому
      </a>

      <header className="bg-surface border-line sticky top-0 z-30 border-b">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 font-semibold">
            <span className="bg-brand-600 grid size-8 place-items-center rounded-lg text-white">
              <BagIcon width={18} height={18} />
            </span>
            Кабинет покупателя
          </Link>
          <span className="text-muted border-line ml-auto rounded-md border px-2 py-0.5 text-xs font-medium">
            Учебный прототип
          </span>
        </div>
      </header>

      <main
        id="main"
        className="mx-auto w-full max-w-6xl flex-1 px-4 pt-4 pb-28 sm:px-6 sm:pt-6 lg:pb-12"
      >
        <Outlet />
      </main>

      <ScrollRestoration />
    </div>
  )
}
