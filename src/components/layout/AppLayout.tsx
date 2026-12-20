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

      <header className="bg-brand-600 sticky top-0 z-30 text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="bg-sun-300 text-ink grid size-9 -rotate-6 place-items-center rounded-xl shadow-sm">
              <BagIcon width={20} height={20} />
            </span>
            <span className="leading-tight">
              <span className="font-display block text-base font-semibold tracking-tight">
                кабинет
              </span>
              <span className="block text-xs text-white/70">покупателя</span>
            </span>
          </Link>
          <span className="ml-auto rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            Учебный прототип
          </span>
        </div>
      </header>

      <main
        id="main"
        className="mx-auto w-full max-w-6xl flex-1 px-4 pt-5 pb-32 sm:px-6 sm:pt-8 lg:pb-16"
      >
        <Outlet />
      </main>

      <ScrollRestoration />
    </div>
  )
}
