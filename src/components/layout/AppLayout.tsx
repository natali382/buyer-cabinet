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

      <header className="bg-brand-600 sticky top-0 z-30 text-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-6 px-4 sm:h-18 sm:px-6">
          <Link to="/orders" className="flex items-center gap-2.5">
            <span className="bg-sun-300 text-ink grid size-9 -rotate-6 place-items-center rounded-xl shadow-sm">
              <BagIcon width={20} height={20} />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">кабинет</span>
          </Link>

          <nav aria-label="Основная навигация" className="hidden gap-1 sm:flex">
            {NAV.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                    isActive
                      ? 'text-brand-700 bg-white'
                      : 'text-white/80 hover:bg-white/15 hover:text-white',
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
            className="text-ink ring-brand-600 hover:ring-sun-300 ml-auto grid size-10 place-items-center rounded-full bg-pink-300 ring-2 transition"
          >
            <UserIcon width={20} height={20} />
          </Link>
        </div>
      </header>

      <main
        id="main"
        className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-32 sm:px-6 sm:pt-8 sm:pb-16"
      >
        <Outlet />
      </main>

      {/* Нижняя навигация на телефонах — до неё удобно дотянуться большим пальцем */}
      <nav
        aria-label="Основная навигация"
        className="fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(env(safe-area-inset-bottom),0.75rem)] sm:hidden"
      >
        <div className="bg-ink shadow-pop mx-auto grid max-w-xs grid-cols-2 gap-1 rounded-full p-1.5">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition-colors',
                  isActive ? 'bg-sun-300 text-ink' : 'text-white/70',
                )
              }
            >
              <Icon width={20} height={20} />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>

      <ScrollRestoration />
    </div>
  )
}
