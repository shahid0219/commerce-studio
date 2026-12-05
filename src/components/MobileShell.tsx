import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'

const tabs = [
  { label: 'Home', to: '/mobile', icon: 'home' },
  { label: 'Search', to: '/mobile/search', icon: 'search' },
  { label: 'Bag', to: '/mobile/bag', icon: 'shopping_bag' },
  { label: 'Orders', to: '/mobile/orders', icon: 'receipt_long' },
]

export function MobileShell({
  children,
  title,
  back,
  actions,
}: {
  children: ReactNode
  title?: string
  back?: string
  actions?: ReactNode
}) {
  const { pathname } = useLocation()
  const { count } = useCart()

  return (
    <div className="min-h-screen bg-light-surface pb-24">
      <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface/90 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between gap-3 px-4">
          {back ? (
            <Link to={back} className="btn-icon h-9 w-9" aria-label="Go back">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_back
              </span>
            </Link>
          ) : (
            <Link to="/mobile" className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-light-primary text-light-on-primary shadow-primary">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  storefront
                </span>
              </span>
              <span className="font-headline text-headline-sm text-light-on-surface">
                {title ?? 'Commerce Studio'}
              </span>
            </Link>
          )}

          {back && title ? (
            <span className="truncate font-headline text-headline-sm text-light-on-surface">{title}</span>
          ) : null}

          <div className="flex items-center gap-2">
            {actions}
            <Link to="/mobile/bag" className="btn-icon relative h-9 w-9" aria-label={`Bag, ${count} items`}>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                shopping_bag
              </span>
              {count > 0 ? (
                <span
                  key={count}
                  className="absolute -right-1 -top-1 inline-flex h-[18px] min-w-[18px] animate-scale-in items-center justify-center rounded-full bg-light-primary px-1 font-mono text-[10px] tabular-nums text-light-on-primary"
                >
                  {count}
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 h-[72px] border-t border-light-outline-variant bg-light-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-md items-stretch justify-around px-2">
          {tabs.map((tab) => {
            const active = pathname === tab.to
            return (
              <Link
                key={tab.to}
                to={tab.to}
                data-active={active}
                aria-current={active ? 'page' : undefined}
                className="bottom-tab relative py-2.5"
              >
                <span className="relative">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {tab.icon}
                  </span>
                  {tab.to === '/mobile/bag' && count > 0 ? (
                    <span className="absolute -right-2 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-light-primary px-1 font-mono text-[9px] tabular-nums text-light-on-primary">
                      {count}
                    </span>
                  ) : null}
                </span>
                {tab.label}
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
