import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { useLockBodyScroll } from '../lib/hooks'

const primaryNav = [
  { label: 'Sales Overview', to: '/admin', icon: 'analytics' },
  { label: 'Orders', to: '/admin#recent-orders', icon: 'receipt_long' },
  { label: 'Products', to: '/admin/products', icon: 'inventory_2' },
  { label: 'Inventory', to: '/admin/inventory', icon: 'warehouse' },
  { label: 'Customers', to: '/admin/customers', icon: 'group' },
  { label: 'Categories', to: '/admin/categories', icon: 'category' },
  { label: 'Discounts & Coupons', to: '/admin/discounts', icon: 'sell' },
]

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation()
  const pathname = location.pathname

  return (
    <div className="flex h-full flex-col justify-between gap-6 p-5">
      <div className="flex flex-col gap-6">
        <Link to="/admin" onClick={onNavigate} className="group flex items-center gap-2.5 px-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-light-primary text-light-on-primary shadow-primary transition-transform duration-300 group-hover:scale-105">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              storefront
            </span>
          </span>
          <span className="font-headline text-headline-sm text-light-on-surface">
            Commerce Studio
          </span>
        </Link>

        <nav aria-label="Admin navigation" className="flex flex-col gap-1">
          {primaryNav.map((item) => {
            const [basePath, hash] = item.to.split('#')
            const active = hash
              ? pathname === basePath && location.hash === `#${hash}`
              : pathname === item.to
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={onNavigate}
                data-active={active}
                aria-current={active ? 'page' : undefined}
                className="nav-rail-link"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {item.label === 'Orders' ? (
                  <span className="ml-auto rounded-full bg-light-surface-container-high px-2 py-0.5 font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                    18
                  </span>
                ) : null}
              </Link>
            )
          })}
        </nav>

        <div className="border-t border-light-outline-variant pt-4">
          <p className="mb-2 px-3.5 font-label text-label-sm uppercase tracking-[0.12em] text-light-on-surface-variant">
            Storefront
          </p>
          <Link
            to="/studio"
            onClick={onNavigate}
            className="group flex items-center justify-between gap-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-light-surface-container-low hover:shadow-soft"
          >
            <span className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                palette
              </span>
              <span className="font-label text-label-md text-light-on-surface">
                Customization Studio
              </span>
            </span>
            <span
              className="material-symbols-outlined text-[16px] text-light-on-surface-variant transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              open_in_new
            </span>
          </Link>
          <Link
            to="/"
            onClick={onNavigate}
            className="mt-2 flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 font-label text-label-md text-light-on-surface-variant transition-colors hover:bg-light-surface-container hover:text-light-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              visibility
            </span>
            View storefront
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-light-outline-variant px-2 pt-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-label text-label-md text-on-ink">
          ML
        </div>
        <div className="min-w-0">
          <p className="font-label text-label-md text-light-on-surface">Maya Lin</p>
          <p className="font-body text-body-sm text-light-on-surface-variant">Flagship Merchant</p>
        </div>
        <span className="ml-auto h-2 w-2 rounded-full bg-success shadow-[0_0_0_3px_rgba(21,128,61,0.15)]" />
      </div>
    </div>
  )
}

export function AdminFrame({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useLockBodyScroll(menuOpen)

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <div className="flex min-h-screen bg-light-surface">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-light-outline-variant bg-light-surface-container-low lg:block">
        <SidebarContent />
      </aside>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 animate-fade-in bg-ink/50 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Admin navigation"
            className="absolute inset-y-0 left-0 w-[86%] max-w-xs animate-slide-in-right overflow-y-auto bg-light-surface-container-low shadow-float"
          >
            <SidebarContent onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  )
}

export function AdminShell({
  children,
  title,
  subtitle,
  actions,
  breadcrumb,
}: {
  children: ReactNode
  title: string
  subtitle?: string
  actions?: ReactNode
  breadcrumb?: string
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const { count } = useCart()

  useLockBodyScroll(menuOpen)

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <div className="flex min-h-screen bg-light-surface">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-light-outline-variant bg-light-surface-container-low lg:block">
        <SidebarContent />
      </aside>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 animate-fade-in bg-ink/50 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Admin navigation"
            className="absolute inset-y-0 left-0 w-[86%] max-w-xs animate-slide-in-right overflow-y-auto bg-light-surface-container-low shadow-float"
          >
            <SidebarContent onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface/85 backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label="Open navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
                className="btn-icon lg:hidden"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  menu
                </span>
              </button>
              <div className="min-w-0">
                {breadcrumb ? (
                  <p className="font-label text-label-sm uppercase tracking-[0.12em] text-light-on-surface-variant">
                    {breadcrumb}
                  </p>
                ) : null}
                <h1 className="truncate font-headline text-headline-md text-light-on-surface md:text-headline-lg">
                  {title}
                </h1>
                {subtitle ? (
                  <p className="truncate font-body text-body-sm text-light-on-surface-variant">
                    {subtitle}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <Link to="/bag" className="btn-icon relative" aria-label={`Shopping bag, ${count} items`}>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  shopping_bag
                </span>
                {count > 0 ? (
                  <span
                    key={count}
                    className="absolute -right-1 -top-1 inline-flex h-5 min-w-[20px] animate-scale-in items-center justify-center rounded-full bg-light-primary px-1 font-mono text-[11px] tabular-nums text-light-on-primary"
                  >
                    {count}
                  </span>
                ) : null}
              </Link>
              <button type="button" aria-label="Notifications" className="btn-icon relative">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  notifications
                </span>
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-light-primary" />
              </button>
              {actions}
            </div>
          </div>
        </header>

        <div className="bg-canvas-glow flex-1 px-4 py-6 md:px-8 md:py-8">{children}</div>
      </div>
    </div>
  )
}
