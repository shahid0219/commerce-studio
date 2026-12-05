import { Link } from 'react-router-dom'
import { MobileShell } from '../../components/MobileShell'
import { useCart } from '../../lib/cart'
import { products } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'

const freeShippingTarget = 15000

function productHref(lineId: string, productId?: string) {
  const match =
    productId ?? products.find((product) => lineId === product.id || lineId.startsWith(`${product.id}-`))?.id
  return `/mobile/product?id=${match ?? lineId}`
}

export default function MobileBag() {
  const { lines, subtotal, setQty, remove } = useCart()
  const remaining = Math.max(freeShippingTarget - subtotal, 0)
  const progress = Math.min((subtotal / freeShippingTarget) * 100, 100)
  const totalItems = lines.reduce((sum, line) => sum + line.qty, 0)

  return (
    <MobileShell title="Your Bag" back="/mobile/search">
      {lines.length === 0 ? (
        <div className="mx-4 mt-8 flex animate-scale-in flex-col items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-8 text-center shadow-soft">
          <span className="material-symbols-outlined text-[32px] text-light-primary" aria-hidden="true">
            shopping_bag
          </span>
          <h2 className="font-headline text-headline-sm text-light-on-surface">Your bag is empty</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Add something from the autumn edit to see it here.
          </p>
          <Link to="/mobile/search" className="btn-primary btn-md mt-1">
            Browse catalog
          </Link>
        </div>
      ) : (
        <>
          <div className="px-4 pt-4">
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3">
              <p className="font-body text-body-sm text-light-on-surface">
                {remaining === 0
                  ? 'Free express shipping unlocked.'
                  : `${formatPrice(remaining)} away from free express shipping`}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-light-surface-container-high">
                <div
                  className="h-full rounded-full bg-light-primary transition-[width] duration-500 ease-surface-enter"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 px-4 py-4">
            {lines.map((line) => (
              <article
                key={`${line.id}-${line.size ?? ''}`}
                className="surface flex gap-3 p-3"
              >
                <img
                  src={line.image}
                  alt={line.name}
                  className="h-24 w-20 rounded-DEFAULT border border-light-outline-variant object-cover"
                />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={productHref(line.id, line.productId)}
                      className="font-label text-label-md text-light-on-surface"
                    >
                      {line.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => remove(line.id)}
                      className="text-light-on-surface-variant transition-colors hover:text-light-error"
                      aria-label={`Remove ${line.name}`}
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {line.size ?? line.meta ?? 'One size'}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-low px-1 py-0.5">
                      <button
                        type="button"
                        onClick={() => setQty(line.id, line.qty - 1)}
                        disabled={line.qty <= 1}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container-high disabled:opacity-40"
                        aria-label="Decrease quantity"
                      >
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          remove
                        </span>
                      </button>
                      <span className="min-w-4 text-center font-mono text-mono-sm tabular-nums">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(line.id, line.qty + 1)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container-high"
                        aria-label="Increase quantity"
                      >
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          add
                        </span>
                      </button>
                    </div>
                    <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                      {formatPrice(line.price * line.qty)}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-4 mb-4 flex flex-col gap-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">
                Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})
              </span>
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">Shipping</span>
              <span className="font-mono text-mono-md text-success">Free</span>
            </div>
            <div className="mt-1 flex items-center justify-between border-t border-light-outline-variant pt-3">
              <span className="font-headline text-headline-sm text-light-on-surface">Total</span>
              <span className="font-headline text-headline-sm tabular-nums text-light-on-surface">
                {formatPrice(subtotal)}
              </span>
            </div>
          </div>

          <div className="border-t border-light-outline-variant bg-light-surface px-4 py-3">
            <Link to="/mobile/checkout" className="btn-primary btn-lg w-full">
              Checkout · {formatPrice(subtotal)}
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </>
      )}
    </MobileShell>
  )
}
