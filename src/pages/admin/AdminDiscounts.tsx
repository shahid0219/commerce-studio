import { useMemo, useState } from 'react'
import { AdminShell } from '../../components/AdminShell'
import { formatPrice } from '../../lib/hooks'

type Coupon = {
  code: string
  value: string
  used: number
  limit: number
  expires: string
  state: 'active' | 'expired'
}

const seedCoupons: Coupon[] = [
  { code: 'AUTUMN15', value: '15% off order', used: 214, limit: 500, expires: 'Dec 31, 2026', state: 'active' },
  { code: 'WELCOME500', value: `${formatPrice(500)} off first order`, used: 89, limit: 250, expires: 'Jan 15, 2027', state: 'active' },
  { code: 'RUNCLUB10', value: '10% off Sports', used: 41, limit: 100, expires: 'Dec 20, 2026', state: 'active' },
  { code: 'SUMMER25', value: '25% off order', used: 400, limit: 400, expires: 'Sep 30, 2026', state: 'expired' },
]

type Filter = 'all' | 'active' | 'expired'

export default function AdminDiscounts() {
  const [coupons, setCoupons] = useState(seedCoupons)
  const [filter, setFilter] = useState<Filter>('all')
  const [code, setCode] = useState('')
  const [type, setType] = useState<'percent' | 'fixed'>('percent')
  const [value, setValue] = useState('')
  const [limit, setLimit] = useState('300')
  const [expiry, setExpiry] = useState('2027-01-31')
  const [notice, setNotice] = useState('')

  const filtered = useMemo(
    () => (filter === 'all' ? coupons : coupons.filter((coupon) => coupon.state === filter)),
    [coupons, filter],
  )

  const activeCount = coupons.filter((coupon) => coupon.state === 'active').length

  function createCoupon(event: React.FormEvent) {
    event.preventDefault()
    const trimmed = code.trim().toUpperCase()
    const amount = Number(value)
    if (!trimmed || !amount) return
    const discount = type === 'percent' ? `${amount}% off order` : `${formatPrice(amount)} off order`
    const formattedExpiry = new Date(`${expiry}T00:00:00`).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    setCoupons((current) => [
      {
        code: trimmed,
        value: discount,
        used: 0,
        limit: Number(limit) || 100,
        expires: formattedExpiry,
        state: 'active',
      },
      ...current,
    ])
    setNotice(`${trimmed} is live — ${discount}`)
    setCode('')
    setValue('')
    setFilter('all')
  }

  return (
    <AdminShell
      title="Discounts & Coupons"
      breadcrumb="Growth"
      subtitle={`${activeCount} active campaigns · ${coupons.length} total codes`}
      actions={
        <a href="#create-coupon" className="btn btn-md bg-ink text-on-ink hover:opacity-90">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add
          </span>
          Create Discount
        </a>
      }
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section className="surface overflow-hidden lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant px-6 py-4">
            <h2 className="font-headline text-headline-md text-light-on-surface">Discount Codes</h2>
            <div className="flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container-low p-0.5">
              {(['all', 'active', 'expired'] as Filter[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  aria-pressed={filter === option}
                  className={`rounded-full px-3.5 py-1 font-label text-label-sm capitalize transition-colors duration-200 ${
                    filter === option
                      ? 'bg-light-primary text-light-on-primary shadow-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {notice ? (
            <div className="flex items-center justify-between gap-3 border-b border-success/20 bg-success-container px-6 py-3">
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

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                  <th scope="col" className="table-head-cell">Code</th>
                  <th scope="col" className="table-head-cell">Value</th>
                  <th scope="col" className="table-head-cell">Usage</th>
                  <th scope="col" className="table-head-cell">Expires</th>
                  <th scope="col" className="table-head-cell">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filtered.map((coupon) => (
                  <tr
                    key={coupon.code}
                    className={`transition-colors hover:bg-light-surface-container-low ${
                      coupon.state === 'expired' ? 'text-light-on-surface-variant' : ''
                    }`}
                  >
                    <td className="table-cell font-mono text-mono-md text-light-on-surface">{coupon.code}</td>
                    <td className="table-cell font-body text-body-md text-light-on-surface">{coupon.value}</td>
                    <td className="table-cell font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                      <span className="flex flex-col gap-1">
                        <span>
                          {coupon.used} / {coupon.limit}
                        </span>
                        <span className="h-1 w-20 overflow-hidden rounded-full bg-light-surface-container-high">
                          <span
                            className="block h-full rounded-full bg-light-primary"
                            style={{ width: `${Math.min((coupon.used / coupon.limit) * 100, 100)}%` }}
                          />
                        </span>
                      </span>
                    </td>
                    <td className="table-cell font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                      {coupon.expires}
                    </td>
                    <td className="table-cell">
                      <span
                        className={`badge ${
                          coupon.state === 'active'
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-light-surface-container-high text-light-on-surface-variant'
                        }`}
                      >
                        {coupon.state === 'active' ? 'Active' : 'Expired'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-6 py-14 text-center">
              <span className="material-symbols-outlined text-[28px] text-light-primary" aria-hidden="true">
                sell
              </span>
              <p className="font-headline text-headline-sm text-light-on-surface">
                No {filter} coupons
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Create one on the right to start a campaign.
              </p>
            </div>
          ) : null}
        </section>

        <aside id="create-coupon" className="surface flex scroll-mt-24 flex-col gap-5 p-6 lg:col-span-4">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">Create Discount Code</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Codes apply at checkout to every eligible order.
            </p>
          </div>
          <form className="flex flex-col gap-4" onSubmit={createCoupon}>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Coupon code</span>
              <input
                type="text"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder="WINTER20"
                required
                className="field-square font-mono uppercase"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Type</span>
                <select
                  value={type}
                  onChange={(event) => setType(event.target.value as 'percent' | 'fixed')}
                  className="select-field w-full"
                >
                  <option value="percent">Percentage (%)</option>
                  <option value="fixed">Fixed (₹)</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Value</span>
                <input
                  type="number"
                  min="1"
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  placeholder="20"
                  required
                  className="field-square font-mono"
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Usage limit</span>
                <input
                  type="number"
                  min="1"
                  value={limit}
                  onChange={(event) => setLimit(event.target.value)}
                  className="field-square font-mono"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Expiry date</span>
                <input
                  type="date"
                  value={expiry}
                  onChange={(event) => setExpiry(event.target.value)}
                  className="field-square font-mono text-mono-sm"
                />
              </label>
            </div>
            <button type="submit" className="btn-primary btn-md w-full">
              Activate Discount
            </button>
          </form>
          <p className="flex items-start gap-2 border-t border-light-outline-variant pt-4 font-body text-body-sm text-light-on-surface-variant">
            <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
              info
            </span>
            Demo campaign builder. Coupons update this table instantly and are not persisted to a server.
          </p>
        </aside>
      </div>
    </AdminShell>
  )
}
