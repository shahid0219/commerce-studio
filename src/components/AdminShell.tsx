import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { useLockBodyScroll } from '../lib/hooks'

type NavItem = { label: string; to: string; icon: string; badge?: string }

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: 'Operate',
    items: [
      { label: 'Sales Overview', to: '/admin', icon: 'analytics' },
      { label: 'Orders', to: '/admin#recent-orders', icon: 'receipt_long', badge: '18' },
    ],
  },
  {
    label: 'Catalog',
    items: [
      { label: 'Products', to: '/admin/products', icon: 'inventory_2' },
      { label: 'Inventory', to: '/admin/inventory', icon: 'warehouse', badge: '4' },
      { label: 'Categories', to: '/admin/categories', icon: 'category' },
    ],
  },
  {
    label: 'Growth',
    items: [
      { label: 'Customers', to: '/admin/customers', icon: 'group' },
      { label: 'Discounts & Coupons', to: '/admin/discounts', icon: 'sell' },
    ],
  },
]

function SidebarLink({
  item,
  active,
  onNavigate,
}: {
  item: NavItem
  active: boolean
  onNavigate?: () => void
}) {
  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      data-active={active}
      aria-current={active ? 'page' : undefined}
      className={`group relative flex items-center gap-3 rounded-DEFAULT px-3 py-2 font-label text-label-md transition-[background-color,color,box-shadow] duration-200 ${
        active
          ? 'bg-light-surface-container-lowest text-light-on-surface shadow-soft'
          : 'text-light-on-surface-variant hover:bg-light-surface-container/70 hover:text-light-on-surface'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-2 left-0 w-[2px] rounded-full bg-light-primary transition-opacity duration-200 ${
          active ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <span
        className={`material-symbols-outlined text-[18px] transition-colors ${
          active ? 'text-light-primary' : 'text-light-on-surface-variant group-hover:text-light-on-surface'
        }`}
        aria-hidden="true"
      >
        {item.icon}
      </span>
      <span className="truncate">{item.label}</span>
      {item.badge ? (
        <span
          className={`ml-auto rounded-full px-2 py-0.5 font-mono text-[10px] tabular-nums ${
            active
              ? 'bg-light-primary text-light-on-primary'
              : 'bg-light-surface-container-high text-light-on-surface-variant'
          }`}
        >
          {item.badge}
        </span>
      ) : null}
    </Link>
  )
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation()
  const pathname = location.pathname

  const isActive = (to: string) => {
    const [basePath, hash] = to.split('#')
    return hash ? pathname === basePath && location.hash === `#${hash}` : pathname === to
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-col gap-5 px-4 pt-5">
        <Link to="/admin" onClick={onNavigate} className="group flex items-center gap-2.5 px-1">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-DEFAULT bg-light-primary text-light-on-primary transition-transform duration-300 group-hover:scale-105">
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              storefront
            </span>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-headline text-[15px] font-semibold text-light-on-surface">
              Commerce Studio
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-light-on-surface-variant">
              Merchant OS
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-DEFAULT bg-ink font-mono text-[11px] text-on-ink">
            FL
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-label text-label-md text-light-on-surface">Flagship Store</p>
            <p className="flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              Live · ₹
            </p>
          </div>
          <span className="material-symbols-outlined text-[16px] text-light-on-surface-variant" aria-hidden="true">
            unfold_more
          </span>
        </div>
      </div>

      <nav aria-label="Admin navigation" className="mt-6 flex flex-1 flex-col gap-5 overflow-y-auto px-3 pb-4">
        {navGroups.map((group) => (
          <div key={group.label} className="flex flex-col gap-1">
            <p className="px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-light-on-surface-variant/80">
              {group.label}
            </p>
            {group.items.map((item) => (
              <SidebarLink
                key={item.label}
                item={item}
                active={isActive(item.to)}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ))}
      </nav>

      <div className="flex flex-col gap-2 border-t border-light-outline-variant px-4 py-4">
        <Link
          to="/studio"
          onClick={onNavigate}
          className="group flex items-center justify-between gap-2 rounded-DEFAULT px-3 py-2 transition-colors duration-200 hover:bg-light-surface-container/70"
        >
          <span className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
              palette
            </span>
            <span className="font-label text-label-md text-light-on-surface">Customization Studio</span>
          </span>
          <span
            className="material-symbols-outlined text-[15px] text-light-on-surface-variant transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            open_in_new
          </span>
        </Link>
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-DEFAULT px-3 py-2 font-label text-label-md text-light-on-surface-variant transition-colors duration-200 hover:bg-light-surface-container/70 hover:text-light-on-surface"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            visibility
          </span>
          View storefront
        </Link>

        <div className="mt-2 flex items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-light-surface-container-high font-label text-label-md text-light-on-surface">
            ML
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate font-label text-label-md text-light-on-surface">Maya Lin</p>
            <p className="truncate font-body text-body-sm text-light-on-surface-variant">
              Flagship merchant
            </p>
          </div>
          <span className="material-symbols-outlined text-[16px] text-light-on-surface-variant" aria-hidden="true">
            more_vert
          </span>
        </div>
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
      <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 border-r border-light-outline-variant bg-light-surface-container-low lg:block shadow-soft">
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
            className="absolute inset-y-0 left-0 w-[86%] max-w-[288px] animate-slide-in-right overflow-y-auto bg-light-surface-container-low shadow-float"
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
      <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 border-r border-light-outline-variant bg-light-surface-container-low lg:block shadow-soft">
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
            className="absolute inset-y-0 left-0 w-[86%] max-w-[288px] animate-slide-in-right overflow-y-auto bg-light-surface-container-low shadow-float"
          >
            <SidebarContent onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface/90 backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 md:px-8">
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
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-light-on-surface-variant">
                    {breadcrumb}
                  </p>
                ) : null}
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h1 className="truncate font-headline text-headline-md text-light-on-surface">
                    {title}
                  </h1>
                  {subtitle ? (
                    <p className="truncate font-body text-body-sm text-light-on-surface-variant">
                      {subtitle}
                    </p>
                  ) : null}
                </div>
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

        <div className="flex-1 px-4 py-6 md:px-8 md:py-7">{children}</div>
      </div>
    </div>
  )
}
