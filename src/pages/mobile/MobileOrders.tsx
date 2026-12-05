import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MobileShell } from '../../components/MobileShell'
import { formatPrice } from '../../lib/hooks'
import { asset } from '../../lib/asset'

type Order = {
  id: string
  status: 'In Transit' | 'Delivered'
  placed: string
  total: number
  note: string
  eta: string
  images: string[]
  productId: string
}

const orders: Order[] = [
  {
    id: '#CS-4921',
    status: 'In Transit',
    placed: 'Dec 04, 2026',
    total: 6999,
    note: 'Studio ANC Headphones · Bronze',
    eta: 'Arrives tomorrow by 6 PM',
    images: [asset('/assets/stitch-image-1.jpg')],
    productId: 'studio-anc',
  },
  {
    id: '#CS-4889',
    status: 'Delivered',
    placed: 'Nov 22, 2026',
    total: 10998,
    note: 'Merino Wool Overshirt + 1 item',
    eta: 'Delivered Nov 25',
    images: [asset('/assets/generated/product-overshirt.jpg'), asset('/assets/generated/product-runner.jpg')],
    productId: 'merino-overshirt',
  },
  {
    id: '#CS-4812',
    status: 'Delivered',
    placed: 'Nov 08, 2026',
    total: 4999,
    note: 'Tactile 65% Keyboard · Terracotta',
    eta: 'Delivered Nov 11',
    images: [asset('/assets/stitch-image-4.jpg')],
    productId: 'tactile-keyboard',
  },
]

const filters = ['All', 'In Transit', 'Delivered'] as const
type Filter = (typeof filters)[number]

export default function MobileOrders() {
  const [filter, setFilter] = useState<Filter>('All')
  const [tracked, setTracked] = useState<string | null>(null)
  const visible = orders.filter((order) => filter === 'All' || order.status === filter)

  return (
    <MobileShell title="Your Orders" back="/mobile">
      <section className="flex items-center gap-3 border-b border-light-outline-variant bg-light-surface-container-low px-4 py-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-headline text-headline-sm text-on-ink">
          ER
        </div>
        <div className="min-w-0">
          <p className="font-headline text-headline-sm text-light-on-surface">Elena Rostova</p>
          <p className="truncate font-body text-body-sm text-light-on-surface-variant">
            elena.rostova@studio.co
          </p>
        </div>
      </section>

      <div className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            className={`chip shrink-0 ${filter === option ? 'chip-active' : 'chip-idle'}`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 px-4 pb-4">
        {visible.map((order) => (
          <article key={order.id} className="surface flex flex-col gap-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono text-mono-md tabular-nums text-light-on-surface">{order.id}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Placed {order.placed}
                </p>
              </div>
              <span
                className={`badge ${
                  order.status === 'In Transit'
                    ? 'bg-warning-container text-on-warning-container'
                    : 'bg-success-container text-on-success-container'
                }`}
              >
                {order.status}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex -space-x-3">
                {order.images.map((image) => (
                  <img
                    key={image}
                    src={image}
                    alt=""
                    className="h-14 w-14 rounded-DEFAULT border border-light-outline-variant object-cover"
                  />
                ))}
              </span>
              <div className="min-w-0">
                <p className="truncate font-label text-label-md text-light-on-surface">{order.note}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">{order.eta}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-light-outline-variant pt-3">
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                {formatPrice(order.total)}
              </span>
              {order.status === 'In Transit' ? (
                <button
                  type="button"
                  onClick={() => setTracked(tracked === order.id ? null : order.id)}
                  aria-expanded={tracked === order.id}
                  className="font-label text-label-md text-light-primary"
                >
                  {tracked === order.id ? 'Hide tracking' : 'Track order'}
                </button>
              ) : (
                <Link
                  to={`/mobile/product?id=${order.productId}`}
                  className="font-label text-label-md text-light-primary"
                >
                  Buy again
                </Link>
              )}
            </div>

            {tracked === order.id ? (
              <ol className="flex animate-fade-in flex-col gap-3 border-t border-light-outline-variant pt-3">
                {[
                  { label: 'Order placed', detail: 'Dec 04 · 12:14 PM', done: true },
                  { label: 'Dispatched · Mumbai hub', detail: 'Dec 04 · 2:40 PM', done: true },
                  { label: 'In transit · Bandra facility', detail: 'Dec 05 · 6:05 AM', done: true },
                  { label: 'Out for delivery', detail: 'Expected today by 6 PM', done: false },
                ].map((step) => (
                  <li key={step.label} className="flex items-start gap-3">
                    <span
                      className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                        step.done ? 'bg-success' : 'border border-light-outline-variant bg-light-surface-container-low'
                      }`}
                    />
                    <span>
                      <span className="block font-label text-label-sm text-light-on-surface">
                        {step.label}
                      </span>
                      <span className="block font-body text-body-sm text-light-on-surface-variant">
                        {step.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            ) : null}
          </article>
        ))}

        {visible.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <span className="material-symbols-outlined text-[28px] text-light-primary" aria-hidden="true">
              inbox
            </span>
            <p className="font-headline text-headline-sm text-light-on-surface">No orders here yet</p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Orders will appear as soon as they are placed.
            </p>
          </div>
        ) : null}
      </div>

      <div className="px-4 pb-8">
        <Link to="/mobile/search" className="btn-secondary btn-md w-full">
          Continue shopping
        </Link>
      </div>
    </MobileShell>
  )
}
