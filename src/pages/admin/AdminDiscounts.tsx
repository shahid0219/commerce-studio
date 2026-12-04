import { Link } from 'react-router-dom'

export default function AdminDiscounts() {
  return (
    <>
      <div className="min-h-screen flex">
        <aside className="w-64 shrink-0 bg-light-surface-container-low border-r border-light-outline-variant min-h-screen hidden lg:flex flex-col justify-between p-5">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-2 px-2">
              <Link to="/admin" className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    storefront
                  </span>
                </span>
                <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Commerce Studio
                </span>
              </Link>
            </div>
            <nav aria-label="Admin navigation" className="flex flex-col gap-1">
              <Link to="/admin" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  analytics
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Sales Overview
                </span>
              </Link>
              <Link to="/admin" className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    receipt_long
                  </span>
                  <span className="font-label text-label-md" data-design-text-token="label-md">
                    Orders
                  </span>
                </span>
                <span className="font-mono text-mono-sm bg-light-surface-container-high text-light-on-surface px-2 py-0.5 rounded-full tabular-nums" data-design-text-token="mono-sm">
                  18
                </span>
              </Link>
              <Link to="/admin/products" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  inventory_2
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Products
                </span>
              </Link>
              <Link to="/admin/inventory" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  warehouse
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Inventory
                </span>
              </Link>
              <Link to="/admin/customers" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  group
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Customers
                </span>
              </Link>
              <Link to="/admin/categories" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  category
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Categories
                </span>
              </Link>
              <Link to="/admin/discounts" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full bg-light-primary text-light-on-primary">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  sell
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Discounts &amp; Coupons
                </span>
              </Link>
            </nav>
            <div className="pt-4 border-t border-light-outline-variant">
              <p className="px-3.5 mb-2 font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                Storefront
              </p>
              <Link to="/studio" className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change ease-state-change">
                <span className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                    palette
                  </span>
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Customization Studio
                  </span>
                </span>
                <span className="material-symbols-outlined text-[16px] text-light-on-surface-variant" aria-hidden="true">
                  open_in_new
                </span>
              </Link>
            </div>
          </div>
          <div className="pt-4 border-t border-light-outline-variant flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-ink text-on-ink flex items-center justify-center font-label text-label-md" data-design-text-token="label-md">
              ML
            </div>
            <div className="min-w-0">
              <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                Maya Lin
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Flagship Merchant
              </p>
            </div>
          </div>
        </aside>
        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                Discounts &amp; Coupons
              </h1>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                 3 Active Campaigns 
              </span>
            </div>
            <button id="focus-create-coupon-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-ink text-on-ink font-label hover:opacity-90 transition-opacity duration-state-change ease-state-change shrink-0">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span className="text-label-md" data-design-text-token="label-md">
                Create Discount
              </span>
            </button>
          </header>
          <main className="flex-1 p-page-margin max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-4">
                <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                  Discount Codes
                </h2>
                <div className="flex items-center gap-2">
                  <button type="button" data-tab="all" className="coupon-tab px-3.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                    <span data-design-text-token="label-sm">
                      All
                    </span>
                  </button>
                  <button type="button" data-tab="active" className="coupon-tab px-3.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm">
                    <span data-design-text-token="label-sm">
                      Active
                    </span>
                  </button>
                  <button type="button" data-tab="expired" className="coupon-tab px-3.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm">
                    <span data-design-text-token="label-sm">
                      Expired
                    </span>
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Code
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Value
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Usage Limit
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Expires
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Status
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody id="coupon-tbody" className="divide-y divide-light-outline-variant">
                    <tr className="coupon-row hover:bg-light-surface-container-low" data-state="active">
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface">
                        <span data-design-text-token="mono-md">
                          AUTUMN15
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface">
                        <span data-design-text-token="body-md">
                          15% off order
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          214 / 500
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          Dec 31, 2026
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr className="coupon-row hover:bg-light-surface-container-low" data-state="active">
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface">
                        <span data-design-text-token="mono-md">
                          WELCOME20
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface">
                        <span data-design-text-token="body-md">
                          $20.00 fixed
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          89 / 250
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          Jan 15, 2027
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr className="coupon-row hover:bg-light-surface-container-low" data-state="active">
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface">
                        <span data-design-text-token="mono-md">
                          RUNCLUB10
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface">
                        <span data-design-text-token="body-md">
                          10% off Sports
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          41 / 100
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          Dec 20, 2026
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr className="coupon-row hover:bg-light-surface-container-low" data-state="expired">
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface-variant">
                        <span data-design-text-token="mono-md">
                          SUMMER25
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          25% off order
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          400 / 400
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          Sep 30, 2026
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-surface-container-high text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">
                          Expired
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                Create Discount Code
              </h2>
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Coupon code
                  </span>
                  <input id="new-code" type="text" placeholder="WINTER20" className="w-full px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface uppercase focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Type
                    </span>
                    <select id="new-type" className="w-full px-3 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface">
                      <option value="%">
                        Percentage (%)
                      </option>
                      <option value="$">
                        Fixed ($)
                      </option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Value
                    </span>
                    <input id="new-val" type="number" placeholder="20" className="w-full px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface" />
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Usage limit
                    </span>
                    <input id="new-limit" type="number" placeholder="300" className="w-full px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md text-light-on-surface" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Expiry date
                    </span>
                    <input id="new-exp" type="date" defaultValue="2027-01-31" className="w-full px-3 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface" />
                  </label>
                </div>
                <button id="publish-coupon-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change ease-state-change shrink-0">
                  <span className="text-label-lg" data-design-text-token="label-lg">
                    Activate Discount
                  </span>
                </button>
              </div>
            </aside>
          </main>
        </div>
      </div>
    </>
  )
}
