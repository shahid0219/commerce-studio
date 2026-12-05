import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { StorefrontShell } from '../../components/StorefrontShell'
import { useCart } from '../../lib/cart'
import { products } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'

function productHref(lineId: string, productId?: string) {
  const match =
    productId ?? products.find((product) => lineId === product.id || lineId.startsWith(`${product.id}-`))?.id
  return `/product/${match ?? lineId}`
}

const FREE_SHIPPING_THRESHOLD = 15000

export default function ShoppingBag() {
  const { lines, count, subtotal, setQty, remove } = useCart()
  const [code, setCode] = useState('')
  const [applied, setApplied] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 2000)
    return () => window.clearTimeout(timer)
  }, [notice])

  const discount = applied ? Math.round(subtotal * 0.15) : 0
  const total = subtotal - discount
  const progress = Math.min(subtotal / FREE_SHIPPING_THRESHOLD, 1)

  function applyCode() {
    if (code.trim().toUpperCase() === 'AUTUMN15') {
      setApplied(true)
      setError('')
      setNotice('AUTUMN15 applied (15% off)')
      return
    }
    setApplied(false)
    setError('That promo code is not recognised.')
  }

  return (
    <StorefrontShell variant="sections">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-gutter-lg px-page-margin py-gutter-xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">
              {count} {count === 1 ? 'item' : 'items'}
            </p>
            <h1 className="mt-2 font-display text-display-xl text-light-on-surface">
              Shopping Bag
            </h1>
          </div>
          <Link to="/search" className="link-underline font-label text-label-md">
            Continue shopping
          </Link>
        </div>

        {lines.length === 0 ? (
          <div className="surface flex animate-scale-in flex-col items-center gap-4 px-6 py-20 text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-light-surface-container-low text-light-primary">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                shopping_bag
              </span>
            </span>
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Your bag is empty
              </h2>
              <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
                Add a piece from the autumn edit to get started.
              </p>
            </div>
            <Link to="/search" className="btn-primary btn-md">
              Browse catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <section className="flex flex-col gap-4 lg:col-span-8">
              <div className="rounded-2xl border border-terracotta/20 bg-light-surface-container-low p-5 shadow-soft sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-label text-label-md text-light-on-surface">
                    {progress >= 1
                      ? 'Free express shipping unlocked'
                      : `Add ${formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} for free express shipping`}
                  </p>
                  <span className="font-mono text-mono-sm tabular-nums text-terracotta">
                    {Math.round(progress * 100)}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-light-surface-container-high">
                  <div
                    className="h-full rounded-full bg-light-primary transition-[width] duration-700 ease-surface-enter"
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
              </div>

              {lines.map((line) => (
                <article
                  key={`${line.id}-${line.size ?? ''}`}
                  className="surface surface-hover flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <Link
                      to={productHref(line.id, line.productId)}
                      className="h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low"
                    >
                      <img
                        src={line.image}
                        alt={line.name}
                        className="h-full w-full object-cover transition-transform duration-500 ease-surface-enter hover:scale-105"
                      />
                    </Link>
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-light-primary">
                        {line.category}
                      </span>
                      <Link
                        to={productHref(line.id, line.productId)}
                        className="font-headline text-headline-sm text-light-on-surface transition-colors hover:text-light-primary"
                      >
                        {line.name}
                      </Link>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {line.meta ?? line.size}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 self-end sm:self-center">
                    <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low px-1.5 py-1">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${line.name}`}
                        onClick={() => setQty(line.id, line.qty - 1)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container disabled:opacity-35"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          remove
                        </span>
                      </button>
                      <span className="w-8 text-center font-mono text-mono-md tabular-nums text-light-on-surface">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${line.name}`}
                        onClick={() => setQty(line.id, line.qty + 1)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          add
                        </span>
                      </button>
                    </div>
                    <span className="w-20 text-right font-mono text-mono-md tabular-nums text-light-on-surface">
                      {formatPrice(line.price * line.qty)}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${line.name}`}
                      onClick={() => remove(line.id)}
                      className="text-light-on-surface-variant transition-colors hover:text-light-error"
                    >
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <aside className="panel flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-4">
              <h2 className="font-headline text-headline-md text-light-on-surface">Order Summary</h2>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="coupon-input"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  Promo code (try AUTUMN15)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="coupon-input"
                    type="text"
                    value={code}
                    onChange={(event) => setCode(event.target.value)}
                    placeholder="AUTUMN15"
                    aria-invalid={!!error}
                    className="field-square flex-1"
                  />
                  <button type="button" onClick={applyCode} className="btn btn-md bg-ink text-on-ink hover:opacity-90">
                    Apply
                  </button>
                </div>
                <p role="status" aria-live="polite" className="min-h-[18px] font-body text-body-sm">
                  {error ? (
                    <span className="text-light-error">{error}</span>
                  ) : notice ? (
                    <span className="text-success">{notice}</span>
                  ) : null}
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t border-light-outline-variant pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
                  <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Express Shipping
                  </span>
                  <span className="font-mono text-mono-md tabular-nums text-success">Free</span>
                </div>
                {applied ? (
                  <div className="flex animate-fade-in items-center justify-between">
                    <span className="font-body text-body-md text-success">Discount (15%)</span>
                    <span className="font-mono text-mono-md tabular-nums text-success">
                      -{formatPrice(discount)}
                    </span>
                  </div>
                ) : null}
                <div className="flex items-center justify-between border-t border-light-outline-variant pt-3">
                  <span className="font-headline text-headline-sm text-light-on-surface">
                    Estimated Total
                  </span>
                  <span className="font-headline text-headline-md tabular-nums text-light-on-surface">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <Link to="/checkout" className="btn-primary btn-lg w-full">
                <span>Proceed to Checkout</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>

              <p className="flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant">
                <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
                  lock
                </span>
                Encrypted checkout · 30-day returns
              </p>
            </aside>
          </div>
        )}
      </div>
    </StorefrontShell>
  )
}
