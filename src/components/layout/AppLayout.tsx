import type { ComponentType, SVGProps } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { BagIcon, BoxIcon, UserIcon } from '@/components/ui'
import { cn } from '@/lib/cn'

interface NavItem {
  to: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const NAV: NavItem[] = [
  { to: '/orders', label: 'Заказы', icon: BoxIcon },
  { to: '/profile', label: 'Профиль', icon: UserIcon },
]

export function AppLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="bg-ink sr-only z-50 rounded-lg px-3 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        К содержимому
      </a>

      <header className="bg-canvas/85 border-line sticky top-0 z-30 border-b backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-8 px-4 sm:px-6">
          <Link to="/orders" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="bg-brand-600 grid size-8 place-items-center rounded-lg text-white">
              <BagIcon width={18} height={18} />
            </span>
            Кабинет
          </Link>

          <nav aria-label="Основная навигация" className="hidden gap-1 sm:flex">
            {NAV.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                    isActive ? 'text-ink bg-black/5' : 'text-muted hover:text-ink',
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/profile"
            aria-label="Профиль"
            className="bg-brand-100 text-brand-700 ml-auto grid size-9 place-items-center rounded-full text-sm font-semibold"
          >
            <UserIcon width={18} height={18} />
          </Link>
        </div>
      </header>

      <main
        id="main"
        className="mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-28 sm:px-6 sm:pt-10 sm:pb-16"
      >
        <Outlet />
      </main>

      {/* Нижняя навигация на телефонах — до неё удобно дотянуться большим пальцем */}
      <nav
        aria-label="Основная навигация"
        className="bg-surface/95 border-line fixed inset-x-0 bottom-0 z-30 border-t pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden"
      >
        <div className="grid grid-cols-2">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-1 py-2.5 text-xs font-medium',
                  isActive ? 'text-brand-600' : 'text-muted',
                )
              }
            >
              <Icon width={22} height={22} />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>

      <ScrollRestoration />
    </div>
  )
}
