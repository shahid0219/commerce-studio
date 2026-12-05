import { useState } from 'react'
import { AdminShell } from '../../components/AdminShell'
import { asset } from '../../lib/asset'

const stockRows = [
  {
    sku: 'CS-SPT-108',
    name: 'Tempo Carbon Runner',
    image: asset('/assets/generated/product-runner.jpg'),
    status: 'Low Stock',
    tone: 'bg-light-error-container text-light-on-error-container',
    start: 5,
  },
  {
    sku: 'CS-FSH-087',
    name: 'Weekend Leather Tote',
    image: asset('/assets/generated/product-tote.jpg'),
    status: 'Low Stock',
    tone: 'bg-warning-container text-on-warning-container',
    start: 7,
  },
  {
    sku: 'CS-FSH-042',
    name: 'Merino Wool Overshirt',
    image: asset('/assets/generated/product-overshirt.jpg'),
    status: 'Healthy',
    tone: 'bg-success-container text-on-success-container',
    start: 42,
  },
  {
    sku: 'CS-ELC-214',
    name: 'Studio ANC Headphones',
    image: asset('/assets/stitch-image-1.jpg'),
    status: 'Healthy',
    tone: 'bg-success-container text-on-success-container',
    start: 68,
  },
]

const history = [
  { name: 'Merino Wool Overshirt', note: 'Restocked by Maya Lin · Dec 04', delta: '+24', tone: 'text-success' },
  { name: 'Tempo Carbon Runner', note: 'Order #CS-4920 · Dec 04', delta: '-3', tone: 'text-light-error' },
  { name: 'Studio ANC Headphones', note: 'Cycle count verified · Dec 03', delta: '68', tone: 'text-light-on-surface-variant' },
]

export default function AdminInventory() {
  const [stock, setStock] = useState<Record<string, number>>(
    Object.fromEntries(stockRows.map((row) => [row.sku, row.start])),
  )

  const [notice, setNotice] = useState('')

  const adjust = (sku: string, delta: number) =>
    setStock((current) => ({ ...current, [sku]: Math.max(0, current[sku] + delta) }))

  const totalUnits = Object.values(stock).reduce((sum, value) => sum + value, 0)

  return (
    <AdminShell
      title="Inventory"
      breadcrumb="Catalog"
      subtitle="4 low-stock alerts · 4,812 units on hand"
      actions={
        <button
          type="button"
          onClick={() => setNotice('Purchase order PO-1042 drafted · 320 units from the Mumbai hub')}
          className="btn btn-md bg-ink text-on-ink hover:opacity-90"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            local_shipping
          </span>
          Create Purchase Order
        </button>
      }
    >
      <div className="flex flex-col gap-6">
        {notice ? (
          <div className="flex animate-fade-in items-center justify-between gap-3 rounded-DEFAULT border border-success/25 bg-success-container px-4 py-3">
            <p className="font-body text-body-sm text-on-success-container">{notice}</p>
            <button
              type="button"
              onClick={() => setNotice('')}
              className="font-label text-label-sm text-on-success-container underline"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        <section className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Available Units', value: '4,812', note: 'Across 304 active SKUs' },
            { label: 'Low-Stock SKUs', value: '4', note: 'Below 10-unit threshold', tone: 'text-light-error' },
            { label: 'Incoming Restock', value: '320', note: 'Arriving Dec 06, 2026' },
            { label: 'Inventory Value', value: '₹418,900', note: 'Mumbai & Bangalore hubs' },
          ].map((metric) => (
            <article key={metric.label} className="surface flex h-full flex-col justify-between gap-2 p-6">
              <span className="font-label text-label-md text-light-on-surface-variant">{metric.label}</span>
              <p
                className={`font-headline text-headline-lg tabular-nums ${
                  metric.tone ?? 'text-light-on-surface'
                }`}
              >
                {metric.value}
              </p>
              <span className="font-body text-body-sm text-light-on-surface-variant">{metric.note}</span>
            </article>
          ))}
        </section>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <section className="surface overflow-hidden lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant px-6 py-4">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Stock Levels &amp; Adjustments
              </h2>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Adjust units inline · {totalUnits} shown on hand
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                    <th scope="col" className="table-head-cell">Product</th>
                    <th scope="col" className="table-head-cell">SKU</th>
                    <th scope="col" className="table-head-cell">Status</th>
                    <th scope="col" className="table-head-cell text-right">On Hand</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {stockRows.map((row) => (
                    <tr key={row.sku} className="hover:bg-light-surface-container-low">
                      <td className="table-cell">
                        <div className="flex items-center gap-3">
                          <img
                            src={row.image}
                            alt={row.name}
                            className="h-9 w-9 rounded-DEFAULT border border-light-outline-variant object-cover"
                          />
                          <span className="font-label text-label-md text-light-on-surface">{row.name}</span>
                        </div>
                      </td>
                      <td className="table-cell font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                        {row.sku}
                      </td>
                      <td className="table-cell">
                        <span className={`badge ${row.tone}`}>{row.status}</span>
                      </td>
                      <td className="table-cell text-right">
                        <div className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container-low px-1.5 py-1">
                          <button
                            type="button"
                            onClick={() => adjust(row.sku, -1)}
                            disabled={stock[row.sku] === 0}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container disabled:opacity-30"
                            aria-label={`Decrease ${row.name} stock`}
                          >
                            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                              remove
                            </span>
                          </button>
                          <span className="w-8 text-center font-mono text-mono-md tabular-nums text-light-on-surface">
                            {stock[row.sku]}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjust(row.sku, 1)}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container"
                            aria-label={`Increase ${row.name} stock`}
                          >
                            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                              add
                            </span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="surface flex flex-col gap-5 p-6 lg:col-span-4">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">Inventory History</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Latest movements across both hubs
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {history.map((entry) => (
                <div
                  key={entry.name}
                  className="flex items-start justify-between gap-3 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low p-3.5"
                >
                  <div>
                    <p className="font-label text-label-md text-light-on-surface">{entry.name}</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">{entry.note}</p>
                  </div>
                  <span className={`shrink-0 font-mono text-mono-sm tabular-nums ${entry.tone}`}>
                    {entry.delta}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between border-t border-light-outline-variant pt-4">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Last sync
              </span>
              <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">2 min ago</span>
            </div>
          </aside>
        </div>
      </div>
    </AdminShell>
  )
}
