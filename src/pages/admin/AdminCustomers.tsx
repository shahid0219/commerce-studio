import { Link } from 'react-router-dom'

export default function AdminCustomers() {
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
              <Link to="/admin/customers" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full bg-light-primary text-light-on-primary">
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
              <Link to="/admin/discounts" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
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
                Customers
              </h1>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                 1,240 Profiles 
              </span>
            </div>
            <button data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" type="button" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
              <span className="text-label-md" data-design-text-token="label-md">
                Export Directory
              </span>
            </button>
          </header>
          <main className="flex-1 p-page-margin max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
              <div className="p-4 border-b border-light-outline-variant">
                <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="block">
                  <span className="sr-only font-label text-label-md" data-design-text-token="label-md">
                    Search customers
                  </span>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">
                      search
                    </span>
                    <input id="cust-search" type="search" placeholder="Search by name, email, or city..." className="w-full pl-10 pr-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  </div>
                </label>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Customer
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Location
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant text-right">
                        <span data-design-text-token="label-md">
                          Orders
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant text-right">
                        <span data-design-text-token="label-md">
                          Total Spent
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    <tr className="cust-row bg-light-surface-container-low cursor-pointer" data-initials="ER" data-name="Elena Rostova" data-email="elena.rostova@studio.co" data-phone="+1 (415) 555-0194" data-loc="San Francisco, CA" data-orders="6" data-spent="$1,482.00" data-last="#CS-4921 · Dec 04">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-full bg-ink text-on-ink inline-flex items-center justify-center font-label text-label-sm shrink-0" data-design-text-token="label-sm">
                            ER
                          </span>
                          <div>
                            <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Elena Rostova
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                              elena.rostova@studio.co
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          San Francisco, CA
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          6
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          $1,482.00
                        </span>
                      </td>
                    </tr>
                    <tr className="cust-row hover:bg-light-surface-container-low cursor-pointer" data-initials="MV" data-name="Marcus Vance" data-email="m.vance@northstar.io" data-phone="+1 (206) 555-0142" data-loc="Seattle, WA" data-orders="4" data-spent="$964.00" data-last="#CS-4920 · Dec 04">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-label text-label-sm shrink-0" data-design-text-token="label-sm">
                            MV
                          </span>
                          <div>
                            <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Marcus Vance
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                              m.vance@northstar.io
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Seattle, WA
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          4
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          $964.00
                        </span>
                      </td>
                    </tr>
                    <tr className="cust-row hover:bg-light-surface-container-low cursor-pointer" data-initials="ST" data-name="Sora Takahashi" data-email="sora@kanso.design" data-phone="+1 (310) 555-0188" data-loc="Los Angeles, CA" data-orders="9" data-spent="$2,310.00" data-last="#CS-4919 · Dec 04">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-full bg-light-secondary text-light-on-secondary inline-flex items-center justify-center font-label text-label-sm shrink-0" data-design-text-token="label-sm">
                            ST
                          </span>
                          <div>
                            <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Sora Takahashi
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                              sora@kanso.design
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Los Angeles, CA
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          9
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          $2,310.00
                        </span>
                      </td>
                    </tr>
                    <tr className="cust-row hover:bg-light-surface-container-low cursor-pointer" data-initials="DB" data-name="Devon Brooks" data-email="devon.brooks@pace.run" data-phone="+1 (512) 555-0167" data-loc="Austin, TX" data-orders="3" data-spent="$612.00" data-last="#CS-4918 · Dec 03">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-full bg-light-tertiary text-light-on-tertiary inline-flex items-center justify-center font-label text-label-sm shrink-0" data-design-text-token="label-sm">
                            DB
                          </span>
                          <div>
                            <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Devon Brooks
                            </p>
                            <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                              devon.brooks@pace.run
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Austin, TX
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          3
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          $612.00
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <aside className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <span id="prof-initials" className="w-12 h-12 rounded-full bg-ink text-on-ink inline-flex items-center justify-center font-headline text-headline-sm shrink-0" data-design-text-token="headline-sm">
                  ER
                </span>
                <div>
                  <h2 id="prof-name" className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                    Elena Rostova
                  </h2>
                  <p id="prof-loc" className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    San Francisco, CA · VIP Tier
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
                  <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                    Lifetime Spend
                  </span>
                  <p id="prof-spent" className="font-headline text-headline-sm text-light-on-surface tabular-nums" data-design-text-token="headline-sm">
                    $1,482.00
                  </p>
                </div>
                <div className="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
                  <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                    Total Orders
                  </span>
                  <p id="prof-orders" className="font-headline text-headline-sm text-light-on-surface tabular-nums" data-design-text-token="headline-sm">
                    6
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                  Contact Details
                </span>
                <p id="prof-email" className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
                  elena.rostova@studio.co
                </p>
                <p id="prof-phone" className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  +1 (415) 555-0194
                </p>
              </div>
              <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2.5">
                <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                  Recent Order Activity
                </span>
                <div className="p-3 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
                  <span id="prof-last" className="font-mono text-mono-sm text-light-on-surface tabular-nums" data-design-text-token="mono-sm">
                    #CS-4921 · Dec 04
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                    Fulfilled
                  </span>
                </div>
              </div>
            </aside>
          </main>
        </div>
      </div>
    </>
  )
}
