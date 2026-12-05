import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { useLockBodyScroll } from '../lib/hooks'

type NavVariant = 'categories' | 'sections'

const navSets: Record<NavVariant, { label: string; to: string }[]> = {
  categories: [
    { label: 'All', to: '/' },
    { label: 'Fashion', to: '/search?category=fashion' },
    { label: 'Sports', to: '/search?category=sports' },
    { label: 'Electronics', to: '/search?category=electronics' },
    { label: 'Catalog', to: '/search' },
  ],
  sections: [
    { label: 'Home', to: '/' },
    { label: 'Catalog', to: '/search' },
    { label: 'Featured', to: '/search' },
    { label: 'Orders', to: '/orders' },
  ],
}

function useActiveLink() {
  const { pathname, search } = useLocation()

  return (to: string) => {
    const [path, query] = to.split('?')
    if (path !== pathname) return false
    if (!query) return pathname !== '/search' || !new URLSearchParams(search).has('category')
    const expected = new URLSearchParams(query)
    const actual = new URLSearchParams(search)
    for (const [key, value] of expected) if (actual.get(key) !== value) return false
    return true
  }
}

export function StorefrontShell({
  children,
  variant = 'sections',
}: {
  children: ReactNode
  variant?: NavVariant
}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { count } = useCart()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isActive = useActiveLink()
  const links = navSets[variant]

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-light-primary focus:px-4 focus:py-2 focus:font-label focus:text-label-md focus:text-light-on-primary"
      >
        Skip to content
      </a>

      {/* Announcement bar ------------------------------------------------ */}
      <div className="bg-ink text-on-ink">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-center gap-3 px-page-margin">
          <span
            className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-light-inverse-primary sm:block"
            aria-hidden="true"
          />
          <p className="truncate font-body text-[11px] tracking-[0.01em] text-white/90 sm:text-body-sm">
            Free express shipping over ₹15,000
            <span className="mx-2 text-white/30" aria-hidden="true">
              ·
            </span>
            Same-day dispatch before 2:00 PM
          </p>
          <span className="hidden shrink-0 items-center gap-1 rounded-full border border-white/15 px-2.5 py-0.5 font-label text-label-sm text-white/80 lg:inline-flex">
            <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
              bolt
            </span>
            24h dispatch
          </span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 bg-light-surface/90 backdrop-blur-xl transition-[box-shadow,border-color] duration-300 ease-out ${
          scrolled ? 'border-b border-light-outline-variant shadow-soft' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center gap-4 px-page-margin xl:gap-8">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-light-primary text-light-on-primary shadow-primary transition-transform duration-300 ease-surface-enter group-hover:scale-105">
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                storefront
              </span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-headline text-[17px] font-semibold tracking-[-0.015em] text-light-on-surface xl:text-headline-md">
                Commerce Studio
              </span>
              <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.22em] text-light-on-surface-variant xl:block">
                Editorial retail
              </span>
            </span>
          </Link>

          <nav
            aria-label="Store navigation"
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex xl:gap-1"
          >
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                data-active={isActive(link.to)}
                className="nav-link"
              >
                {link.label}
              </Link>
            ))}
            <span className="mx-2 h-5 w-px bg-light-outline-variant" aria-hidden="true" />
            <Link
              to="/admin"
              aria-label="Merchant admin"
              data-active={isActive('/admin')}
              className="nav-link gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                admin_panel_settings
              </span>
              Admin
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault()
                const value = new FormData(event.currentTarget).get('q')
                const query = typeof value === 'string' ? value.trim() : ''
                navigate(query ? `/search?q=${encodeURIComponent(query)}` : '/search')
              }}
              className="hidden md:block"
            >
              <label className="relative flex items-center">
                <span className="sr-only">Search products</span>
                <span
                  className="material-symbols-outlined pointer-events-none absolute left-3 text-[18px] text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  name="q"
                  placeholder="Search the store"
                  className="field h-10 w-44 pl-9 pr-3 text-body-sm xl:w-56"
                />
              </label>
            </form>

            <Link to="/orders" aria-label="Customer account and orders" className="btn-icon">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                person
              </span>
            </Link>

            <Link
              to="/bag"
              aria-label={`Open shopping bag, ${count} items`}
              className="btn-icon relative"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                shopping_bag
              </span>
              {count > 0 ? (
                <span
                  key={count}
                  aria-hidden="true"
                  className="absolute -right-1 -top-1 inline-flex h-5 min-w-[20px] animate-scale-in items-center justify-center rounded-full bg-light-primary px-1 font-mono text-[11px] tabular-nums text-light-on-primary shadow-primary"
                >
                  {count}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="btn-icon lg:hidden"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 animate-fade-in bg-ink/50 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Store menu"
            className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm animate-slide-in-right flex-col gap-6 bg-light-surface p-6 shadow-float"
          >
            <div className="flex items-center justify-between">
              <span className="font-headline text-headline-sm text-light-on-surface">Menu</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="btn-icon"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault()
                const value = new FormData(event.currentTarget).get('q')
                const query = typeof value === 'string' ? value.trim() : ''
                setMenuOpen(false)
                navigate(query ? `/search?q=${encodeURIComponent(query)}` : '/search')
              }}
            >
              <label className="relative flex items-center">
                <span className="sr-only">Search products</span>
                <span
                  className="material-symbols-outlined pointer-events-none absolute left-3.5 text-[18px] text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  search
                </span>
                <input type="search" name="q" placeholder="Search the store" className="field h-11 pl-10" />
              </label>
            </form>

            <nav className="flex flex-col gap-1" aria-label="Mobile store navigation">
              {links.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  data-active={isActive(link.to)}
                  className="nav-rail-link text-label-lg"
                >
                  {link.label}
                  <span className="material-symbols-outlined ml-auto text-[16px]" aria-hidden="true">
                    chevron_right
                  </span>
                </Link>
              ))}
            </nav>

            <div className="border-t border-light-outline-variant pt-4">
              <p className="mb-2 font-label text-label-sm uppercase tracking-[0.08em] text-light-on-surface-variant">
                More views
              </p>
              <div className="flex flex-col gap-1">
                <Link to="/orders" className="nav-rail-link">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    receipt_long
                  </span>
                  Order history
                </Link>
                <Link to="/mobile" className="nav-rail-link">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    smartphone
                  </span>
                  Mobile storefront
                </Link>
                <Link to="/admin" className="nav-rail-link">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    admin_panel_settings
                  </span>
                  Merchant admin
                </Link>
              </div>
            </div>

            <Link to="/bag" className="btn-primary btn-lg mt-auto w-full">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                shopping_bag
              </span>
              View bag · {count} {count === 1 ? 'item' : 'items'}
            </Link>
          </div>
        </div>
      ) : null}

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="mt-16 border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="mx-auto max-w-7xl px-page-margin py-12">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-light-primary text-light-on-primary">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    storefront
                  </span>
                </span>
                <span className="font-headline text-headline-sm text-light-on-surface">
                  Commerce Studio
                </span>
              </div>
              <p className="max-w-xs font-body text-body-sm leading-relaxed text-light-on-surface-variant">
                Editorial retail for fashion, training gear and studio electronics — dispatched from
                one warehouse.
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-light-on-surface-variant">
                <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                Mumbai · Bengaluru hubs
              </p>
            </div>

            <nav aria-label="Shop" className="flex flex-col gap-2">
              <p className="mb-1 font-label text-label-sm uppercase tracking-[0.08em] text-light-on-surface-variant">
                Shop
              </p>
              <NavLink to="/search?category=fashion" className="footer-link">
                Fashion &amp; Clothing
              </NavLink>
              <NavLink to="/search?category=sports" className="footer-link">
                Sports &amp; Fitness
              </NavLink>
              <NavLink to="/search?category=electronics" className="footer-link">
                Electronics &amp; Gadgets
              </NavLink>
            </nav>

            <nav aria-label="Account" className="flex flex-col gap-2">
              <p className="mb-1 font-label text-label-sm uppercase tracking-[0.08em] text-light-on-surface-variant">
                Account
              </p>
              <NavLink to="/orders" className="footer-link">
                Order tracking
              </NavLink>
              <NavLink to="/bag" className="footer-link">
                Shopping bag
              </NavLink>
              <NavLink to="/checkout" className="footer-link">
                Checkout
              </NavLink>
            </nav>

            <nav aria-label="Operations" className="flex flex-col gap-2">
              <p className="mb-1 font-label text-label-sm uppercase tracking-[0.08em] text-light-on-surface-variant">
                Operations
              </p>
              <NavLink to="/admin" className="footer-link">
                Merchant admin
              </NavLink>
              <NavLink to="/studio" className="footer-link">
                Customization studio
              </NavLink>
              <NavLink to="/mobile" className="footer-link">
                Mobile storefront
              </NavLink>
            </nav>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-light-outline-variant pt-6 md:flex-row md:items-center">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              © {new Date().getFullYear()} Commerce Studio. Prices in ₹.
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Powered by Commerce Studio
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
