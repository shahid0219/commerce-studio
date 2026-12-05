import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../../components/Reveal'
import { StorefrontShell } from '../../components/StorefrontShell'
import { formatPrice } from '../../lib/hooks'
import { asset } from '../../lib/asset'

type OrderStatus = 'In Transit' | 'Delivered'

type OrderEvent = { label: string; detail: string; done: boolean }

type Order = {
  id: string
  status: OrderStatus
  placed: string
  total: number
  tracking: string
  eta: string
  items: { name: string; note: string; price: number; image: string }[]
  events: OrderEvent[]
}

const orders: Order[] = [
  {
    id: '#CS-4921',
    status: 'In Transit',
    placed: 'Placed Dec 04, 2026',
    total: 6999,
    tracking: '1Z999AA10123456784',
    eta: 'Estimated arrival: Tomorrow by 6:00 PM',
    items: [
      {
        name: 'Studio ANC Headphones',
        note: 'Brushed Bronze · Qty 1',
        price: 6999,
        image: asset('/assets/stitch-image-1.jpg'),
      },
    ],
    events: [
      { label: 'Order Placed', detail: 'Dec 04, 12:14 PM', done: true },
      { label: 'Dispatched from Mumbai Hub', detail: 'Dec 04, 2:40 PM', done: true },
      { label: 'In Transit to Destination', detail: 'Bandra Regional Facility', done: true },
      { label: 'Out for Delivery', detail: '123 MG Road, Mumbai', done: false },
    ],
  },
  {
    id: '#CS-4889',
    status: 'Delivered',
    placed: 'Placed Nov 22, 2026',
    total: 10998,
    tracking: '1Z999AA10098412201',
    eta: 'Delivered Nov 25, 2026',
    items: [
      {
        name: 'Merino Wool Overshirt',
        note: 'Warm Ochre · Size M',
        price: 4999,
        image: asset('/assets/generated/product-overshirt.jpg'),
      },
      {
        name: 'Tempo Carbon Runner',
        note: 'Terracotta · Size 42',
        price: 3999,
        image: asset('/assets/generated/product-runner.jpg'),
      },
    ],
    events: [
      { label: 'Order Placed', detail: 'Nov 22, 9:02 AM', done: true },
      { label: 'Dispatched from Bangalore Hub', detail: 'Nov 22, 4:18 PM', done: true },
      { label: 'Delivered', detail: 'Nov 25, 2026', done: true },
    ],
  },
  {
    id: '#CS-4812',
    status: 'Delivered',
    placed: 'Placed Nov 08, 2026',
    total: 4999,
    tracking: '1Z999AA10077231044',
    eta: 'Delivered Nov 11, 2026',
    items: [
      {
        name: 'Tactile 65% Keyboard',
        note: 'Terracotta · Qty 1',
        price: 4999,
        image: asset('/assets/stitch-image-4.jpg'),
      },
    ],
    events: [
      { label: 'Order Placed', detail: 'Nov 08, 7:36 PM', done: true },
      { label: 'Dispatched from Delhi Hub', detail: 'Nov 09, 8:15 AM', done: true },
      { label: 'Delivered', detail: 'Nov 11, 2:07 PM', done: true },
    ],
  },
]

const statusStyles: Record<OrderStatus, string> = {
  'In Transit': 'bg-warning-container text-on-warning-container',
  Delivered: 'bg-success-container text-on-success-container',
}

export default function OrderHistory() {
  const [selectedId, setSelectedId] = useState(orders[0].id)
  const selected = orders.find((order) => order.id === selectedId) ?? orders[0]

  return (
    <StorefrontShell variant="sections">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-gutter-lg px-page-margin py-gutter-xl">
        <section className="relative overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low p-6 shadow-soft">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-light-primary/10 blur-3xl"
          />
          <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-headline text-headline-sm text-on-ink shadow-card">
                ER
              </div>
              <div>
                <h1 className="font-headline text-headline-lg text-light-on-surface">
                  Elena Rostova
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  elena.rostova@studio.co · Member since 2024
                </p>
              </div>
            </div>
            <Link to="/search" className="btn-primary btn-md shrink-0">
              Browse Catalog
            </Link>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <section className="flex flex-col gap-4 lg:col-span-7">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Previous Purchases
            </h2>

            {orders.map((order, index) => {
              const active = order.id === selectedId
              return (
                <Reveal key={order.id} delay={index * 70}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(order.id)}
                    aria-pressed={active}
                    className={`surface surface-hover flex w-full flex-col gap-4 p-5 text-left ${
                      active ? 'border-light-primary ring-1 ring-light-primary/30' : ''
                    }`}
                  >
                    <span className="flex flex-wrap items-center justify-between gap-3">
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                          {order.id}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {order.placed}
                        </span>
                      </span>
                      <span className={`badge ${statusStyles[order.status]}`}>{order.status}</span>
                    </span>
                    <span className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-3">
                        <span className="flex -space-x-2">
                          {order.items.map((item) => (
                            <img
                              key={item.name}
                              src={item.image}
                              alt={item.name}
                              className="h-14 w-14 rounded-DEFAULT border border-light-outline-variant object-cover"
                            />
                          ))}
                        </span>
                        <span>
                          <span className="block font-label text-label-md text-light-on-surface">
                            {order.items[0].name}
                            {order.items.length > 1 ? ` + ${order.items.length - 1} item` : ''}
                          </span>
                          <span className="block font-body text-body-sm text-light-on-surface-variant">
                            {order.status === 'Delivered' ? order.eta : 'Tap for tracking details'}
                          </span>
                        </span>
                      </span>
                      <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                        {formatPrice(order.total)}
                      </span>
                    </span>
                  </button>
                </Reveal>
              )
            })}
          </section>

          <aside className="panel flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="font-label text-label-sm uppercase tracking-[0.12em] text-light-primary">
                  Order Details
                </span>
                <h2 key={selected.id} className="animate-fade-in font-headline text-headline-md tabular-nums text-light-on-surface">
                  {selected.id}
                </h2>
              </div>
              <span className={`badge ${statusStyles[selected.status]}`}>{selected.status}</span>
            </div>

            <div className="flex flex-col gap-1.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  UPS Express Tracking
                </span>
                <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
                  {selected.tracking}
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface">{selected.eta}</p>
            </div>

            <ol className="flex flex-col gap-4 pl-1">
              {selected.events.map((event) => (
                <li key={event.label} className="flex items-start gap-3">
                  <span
                    className={`mt-1 h-3 w-3 shrink-0 rounded-full ${
                      event.done
                        ? 'bg-success shadow-[0_0_0_3px_rgba(21,128,61,0.14)]'
                        : 'border border-light-outline-variant bg-light-surface-container-low'
                    }`}
                  />
                  <div>
                    <p
                      className={`font-label text-label-md ${
                        event.done ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {event.label}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {event.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-2 border-t border-light-outline-variant pt-4">
              {selected.items.map((item) => (
                <div key={item.name} className="flex items-center justify-between gap-3">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {item.name}
                  </span>
                  <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
                    {formatPrice(item.price)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Order Total
                </span>
                <span className="font-headline text-headline-sm tabular-nums text-light-on-surface">
                  {formatPrice(selected.total)}
                </span>
              </div>
            </div>

            <Link to="/search" className="btn btn-md w-full bg-ink text-on-ink hover:opacity-90">
              Buy Items Again
            </Link>
          </aside>
        </div>
      </div>
    </StorefrontShell>
  )
}
