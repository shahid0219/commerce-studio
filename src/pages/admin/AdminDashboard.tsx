import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminShell } from '../../components/AdminShell'
import { Reveal } from '../../components/Reveal'
import { StatCard } from '../../components/StatCard'
import { formatPrice, useReveal } from '../../lib/hooks'

const revenueSeries = [
  { label: 'Nov 04', value: 48200 },
  { label: 'Nov 07', value: 56400 },
  { label: 'Nov 10', value: 51800 },
  { label: 'Nov 13', value: 66900 },
  { label: 'Nov 16', value: 71400 },
  { label: 'Nov 19', value: 62300 },
  { label: 'Nov 22', value: 76400 },
  { label: 'Nov 25', value: 81200 },
  { label: 'Nov 28', value: 72900 },
  { label: 'Dec 01', value: 85800 },
  { label: 'Dec 02', value: 82100 },
  { label: 'Dec 04', value: 93800 },
]

const categoryShare = [
  { label: 'Fashion & Clothing', value: 541200, percent: 42, orders: 624, color: '#903F00' },
  { label: 'Electronics & Gadgets', value: 449500, percent: 35, orders: 418, color: '#1E293B' },
  { label: 'Sports & Fitness', value: 293800, percent: 23, orders: 440, color: '#897267' },
]

const orders = [
  { id: '#CS-4921', customer: 'Elena Rostova', category: 'Electronics & Gadgets', date: 'Dec 04, 12:14', status: 'Fulfilled', total: 12998 },
  { id: '#CS-4920', customer: 'Marcus Vance', category: 'Sports & Fitness', date: 'Dec 04, 11:42', status: 'Pending', total: 5230 },
  { id: '#CS-4919', customer: 'Sora Takahashi', category: 'Fashion & Clothing', date: 'Dec 04, 10:08', status: 'Fulfilled', total: 8998 },
  { id: '#CS-4918', customer: 'Devon Brooks', category: 'Sports & Fitness', date: 'Dec 03, 18:55', status: 'Fulfilled', total: 4999 },
  { id: '#CS-4917', customer: 'Claire Moreau', category: 'Fashion & Clothing', date: 'Dec 03, 16:29', status: 'Processing', total: 7497 },
]

const statusStyles: Record<string, string> = {
  Fulfilled: 'bg-success-container text-on-success-container border-success/20',
  Pending: 'bg-warning-container text-on-warning-container border-warning/20',
  Processing: 'bg-light-surface-container-high text-light-on-surface border-light-outline-variant',
}

export default function AdminDashboard() {
  const [hovered, setHovered] = useState<number | null>(null)
  const { ref: chartRef, visible: chartVisible } = useReveal<HTMLDivElement>()

  const max = useMemo(() => Math.max(...revenueSeries.map((point) => point.value)), [])

  function exportCsv() {
    const header = 'Order,Customer,Category,Date,Status,Total'
    const rows = orders.map((order) =>
      [order.id, order.customer, order.category, order.date, order.status, order.total].join(','),
    )
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'commerce-studio-orders.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AdminShell
      title="Sales Overview"
      breadcrumb="Dashboard"
      subtitle="Store performance for the last 30 days"
      actions={
        <>
          <button type="button" onClick={exportCsv} className="btn-secondary btn-md hidden sm:inline-flex">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              download
            </span>
            Export Orders CSV
          </button>
          <Link to="/admin/products" className="btn-primary btn-md">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            Add Product
          </Link>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Gross Revenue"
            value={1284500}
            money
            delta="+14.2%"
            deltaTone="up"
            note="vs. ₹112,480 prior period"
            icon="payments"
          />
          <StatCard
            label="Total Orders"
            value={1482}
            delta="+8.6%"
            deltaTone="up"
            note="18 awaiting fulfillment"
            icon="receipt_long"
          />
          <StatCard
            label="Avg. Order Value"
            value={866.67}
            money
            delta="+5.1%"
            deltaTone="up"
            note="2.3 items per checkout"
            icon="trending_up"
          />
          <StatCard
            label="Inventory Health"
            value="96.4%"
            delta="4 low"
            deltaTone="down"
            note="304 active SKUs in stock"
            icon="warehouse"
          />
        </section>

        <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <article className="surface flex h-full flex-col justify-between gap-6 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Revenue Trajectory
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Daily net sales across all store categories
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                    <span className="h-2.5 w-2.5 rounded-full bg-light-primary" />
                    Net Sales
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                    <span className="h-2.5 w-2.5 rounded-full bg-light-surface-variant" />
                    Prior period
                  </span>
                </div>
              </div>

              <div ref={chartRef}>
                <div className="flex h-56 items-end gap-1.5 sm:gap-2" role="img" aria-label="Daily net revenue over twelve periods">
                  {revenueSeries.map((point, index) => {
                    const height = Math.max((point.value / max) * 100, 4)
                    return (
                      <button
                        key={point.label}
                        type="button"
                        onMouseEnter={() => setHovered(index)}
                        onMouseLeave={() => setHovered(null)}
                        onFocus={() => setHovered(index)}
                        onBlur={() => setHovered(null)}
                        aria-label={`${point.label}: ${formatPrice(point.value)}`}
                        className="group relative flex h-full flex-1 flex-col justify-end rounded-t-md focus-visible:outline-none"
                      >
                        {hovered === index ? (
                          <span className="absolute -top-1 left-1/2 z-10 -translate-x-1/2 -translate-y-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1 font-mono text-mono-sm tabular-nums text-light-on-surface shadow-xl">
                            {formatPrice(point.value)}
                          </span>
                        ) : null}
                        <span
                          style={{
                            height: chartVisible ? `${height}%` : '0%',
                            transitionDelay: `${index * 45}ms`,
                            transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                          }}
                          className={`w-full rounded-t-md transition-[height,background-color] duration-700 ease-surface-enter ${
                            index >= 9
                              ? 'bg-light-primary hover:bg-light-primary-container'
                              : 'bg-light-outline-variant/70 hover:bg-light-outline-variant'
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                  <span>Nov 04</span>
                  <span>Nov 16</span>
                  <span>Nov 28</span>
                  <span>Dec 04</span>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={90}>
            <article className="surface flex h-full flex-col justify-between gap-5 p-6">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Sales by Category
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Share of gross revenue
                </p>
              </div>

              <div className="flex flex-col gap-5">
                {categoryShare.map((category) => (
                  <div key={category.label} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-md text-light-on-surface">
                        {category.label}
                      </span>
                      <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                        {formatPrice(category.value)}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-light-surface-container">
                      <div
                        className="h-full rounded-full transition-[width] duration-700 ease-surface-enter"
                        style={{ width: `${category.percent}%`, backgroundColor: category.color }}
                      />
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {category.percent}% · {category.orders} orders
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-light-outline-variant pt-4">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Active promo: AUTUMN15
                </span>
                <span className="rounded-full bg-light-surface-container-low px-2.5 py-0.5 font-mono text-mono-sm tabular-nums text-light-primary">
                  214 uses
                </span>
              </div>
            </article>
          </Reveal>
        </section>

        <section id="recent-orders" className="flex flex-col gap-4 scroll-mt-28">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-headline text-headline-md text-light-on-surface">Recent Orders</h2>
            <Link to="/admin#recent-orders" className="link-underline font-label text-label-md">
              View all 1,482 orders
            </Link>
          </div>

          <div className="table-shell overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-light-surface-container-low">
                  <th scope="col" className="table-head-cell">Order</th>
                  <th scope="col" className="table-head-cell">Customer</th>
                  <th scope="col" className="table-head-cell">Category</th>
                  <th scope="col" className="table-head-cell">Date</th>
                  <th scope="col" className="table-head-cell">Status</th>
                  <th scope="col" className="table-head-cell text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="table-row">
                    <td className="table-cell font-mono text-mono-md tabular-nums">{order.id}</td>
                    <td className="table-cell">
                      <span className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-light-surface-container-high font-label text-[10px] text-light-on-surface">
                          {order.customer
                            .split(' ')
                            .map((part) => part[0])
                            .join('')}
                        </span>
                        {order.customer}
                      </span>
                    </td>
                    <td className="table-cell text-light-on-surface-variant">{order.category}</td>
                    <td className="table-cell font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                      {order.date}
                    </td>
                    <td className="table-cell">
                      <span className={`badge ${statusStyles[order.status]}`}>{order.status}</span>
                    </td>
                    <td className="table-cell text-right font-mono tabular-nums">
                      {formatPrice(order.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminShell>
  )
}
