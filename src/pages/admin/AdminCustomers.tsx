import { useMemo, useState } from 'react'
import { AdminShell } from '../../components/AdminShell'
import { formatPrice } from '../../lib/hooks'

type Customer = {
  id: string
  name: string
  initials: string
  email: string
  phone: string
  location: string
  orders: number
  spent: number
  last: string
  tier: 'VIP' | 'Gold' | 'Member'
}

const customers: Customer[] = [
  {
    id: 'elena',
    name: 'Elena Rostova',
    initials: 'ER',
    email: 'elena.rostova@studio.co',
    phone: '+91 98765 12345',
    location: 'Mumbai, Maharashtra',
    orders: 6,
    spent: 48204,
    last: '#CS-4921 · Dec 04',
    tier: 'VIP',
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    initials: 'MV',
    email: 'm.vance@northstar.io',
    phone: '+91 91234 56789',
    location: 'Delhi, Delhi',
    orders: 4,
    spent: 32960,
    last: '#CS-4920 · Dec 04',
    tier: 'Gold',
  },
  {
    id: 'sora',
    name: 'Sora Takahashi',
    initials: 'ST',
    email: 'sora@kanso.design',
    phone: '+91 99887 76655',
    location: 'Mumbai, Maharashtra',
    orders: 9,
    spent: 72310,
    last: '#CS-4919 · Dec 04',
    tier: 'VIP',
  },
  {
    id: 'devon',
    name: 'Devon Brooks',
    initials: 'DB',
    email: 'devon.brooks@pace.run',
    phone: '+91 87654 32109',
    location: 'Bangalore, Karnataka',
    orders: 3,
    spent: 18612,
    last: '#CS-4918 · Dec 03',
    tier: 'Member',
  },
]

const tierTone: Record<Customer['tier'], string> = {
  VIP: 'bg-light-primary text-light-on-primary',
  Gold: 'bg-warning-container text-on-warning-container',
  Member: 'bg-light-surface-container-high text-light-on-surface-variant',
}

export default function AdminCustomers() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(customers[0].id)

  function exportDirectory() {
    const header = 'Name,Email,City,Orders,Lifetime Spend'
    const rows = customers.map((customer) =>
      [customer.name, customer.email, customer.location, customer.orders, customer.spent].join(','),
    )
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'commerce-studio-customers.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return customers
    return customers.filter((customer) =>
      `${customer.name} ${customer.email} ${customer.location}`.toLowerCase().includes(term),
    )
  }, [query])

  const selected = customers.find((customer) => customer.id === selectedId) ?? customers[0]

  return (
    <AdminShell
      title="Customers"
      breadcrumb="Growth"
      subtitle="1,240 profiles · 4 shown"
      actions={
        <button type="button" onClick={exportDirectory} className="btn-secondary btn-md">
          Export Directory
        </button>
      }
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="surface overflow-hidden lg:col-span-7">
          <div className="border-b border-light-outline-variant p-4">
            <label className="block">
              <span className="sr-only">Search customers</span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined pointer-events-none absolute left-3.5 text-[18px] text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by name, email, or city…"
                  className="field pl-10"
                />
              </div>
            </label>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                  <th scope="col" className="table-head-cell">Customer</th>
                  <th scope="col" className="table-head-cell">Location</th>
                  <th scope="col" className="table-head-cell text-right">Orders</th>
                  <th scope="col" className="table-head-cell text-right">Total Spent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filtered.map((customer) => {
                  const active = customer.id === selectedId
                  return (
                    <tr
                      key={customer.id}
                      onClick={() => setSelectedId(customer.id)}
                      className={`cursor-pointer transition-colors ${
                        active ? 'bg-light-surface-container-low' : 'hover:bg-light-surface-container-low/60'
                      }`}
                    >
                      <td className="table-cell">
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-label text-label-sm ${
                              active ? 'bg-light-primary text-light-on-primary' : 'bg-ink text-on-ink'
                            }`}
                          >
                            {customer.initials}
                          </span>
                          <div>
                            <p className="font-label text-label-md text-light-on-surface">{customer.name}</p>
                            <p className="font-body text-body-sm text-light-on-surface-variant">
                              {customer.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="table-cell font-body text-body-md text-light-on-surface-variant">
                        {customer.location}
                      </td>
                      <td className="table-cell text-right font-mono text-mono-md tabular-nums text-light-on-surface">
                        {customer.orders}
                      </td>
                      <td className="table-cell text-right font-mono text-mono-md tabular-nums text-light-on-surface">
                        {formatPrice(customer.spent)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center gap-2 px-6 py-14 text-center">
                <span className="material-symbols-outlined text-[28px] text-light-primary" aria-hidden="true">
                  person_search
                </span>
                <p className="font-headline text-headline-sm text-light-on-surface">No customers found</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Try a different name, email or city.
                </p>
              </div>
            ) : null}
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-light-outline-variant px-5 py-3">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Showing {filtered.length} of 1,240 profiles
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className="btn-icon h-8 w-8"
                aria-label="Previous page"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button type="button" className="btn-icon h-8 w-8" aria-label="Next page">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </section>

        <aside className="surface flex flex-col gap-5 p-6 lg:col-span-5">
          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-headline text-headline-sm text-on-ink">
              {selected.initials}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-headline text-headline-md text-light-on-surface">{selected.name}</h2>
                <span className={`badge ${tierTone[selected.tier]}`}>{selected.tier} tier</span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">{selected.location}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low p-3.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Lifetime Spend
              </span>
              <p className="font-headline text-headline-sm tabular-nums text-light-on-surface">
                {formatPrice(selected.spent)}
              </p>
            </div>
            <div className="rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low p-3.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Total Orders
              </span>
              <p className="font-headline text-headline-sm tabular-nums text-light-on-surface">
                {selected.orders}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-light-outline-variant pt-3">
            <span className="font-label text-label-sm text-light-on-surface-variant">Contact Details</span>
            <p className="font-body text-body-md text-light-on-surface">{selected.email}</p>
            <p className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
              {selected.phone}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-light-outline-variant pt-3">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Recent Order Activity
            </span>
            <div className="flex items-center justify-between rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low p-3">
              <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
                {selected.last}
              </span>
              <span className="badge bg-success-container text-on-success-container">Fulfilled</span>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-light-outline-variant pt-4">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Average order value
            </span>
            <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
              {formatPrice(Math.round(selected.spent / selected.orders))}
            </span>
          </div>
        </aside>
      </div>
    </AdminShell>
  )
}
