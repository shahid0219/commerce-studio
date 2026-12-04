import { Link } from 'react-router-dom'

export default function AdminInventory() {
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
              <Link to="/admin/inventory" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full bg-light-primary text-light-on-primary">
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
                Inventory
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm" data-design-text-token="label-sm">
                 4 Low Stock Alerts 
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-ink text-on-ink font-label hover:opacity-90 transition-opacity duration-state-change ease-state-change shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  local_shipping
                </span>
                <span className="text-label-md" data-design-text-token="label-md">
                  Create Purchase Order
                </span>
              </button>
            </div>
          </header>
          <main className="flex-1 p-page-margin max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-2 h-full">
                <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">
                  Available Units
                </span>
                <p className="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">
                  4,812
                </p>
                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                  Across 304 active SKUs
                </span>
              </article>
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-2 h-full">
                <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">
                  Low-Stock SKUs
                </span>
                <p className="font-headline text-headline-lg text-light-error tabular-nums" data-design-text-token="headline-lg">
                  4
                </p>
                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                  Below 10-unit threshold
                </span>
              </article>
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-2 h-full">
                <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">
                  Incoming Restock
                </span>
                <p className="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">
                  320
                </p>
                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                  Arriving Dec 06, 2026
                </span>
              </article>
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-2 h-full">
                <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">
                  Inventory Value
                </span>
                <p className="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">
                  $418,900
                </p>
                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                  San Francisco &amp; Austin hubs
                </span>
              </article>
            </section>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <section className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between gap-4">
                  <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                    Stock Levels &amp; Adjustments
                  </h2>
                  <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    Adjust units inline
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                        <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                          <span data-design-text-token="label-md">
                            Product
                          </span>
                        </th>
                        <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                          <span data-design-text-token="label-md">
                            SKU
                          </span>
                        </th>
                        <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                          <span data-design-text-token="label-md">
                            Status
                          </span>
                        </th>
                        <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant text-right">
                          <span data-design-text-token="label-md">
                            On Hand
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant">
                      <tr className="hover:bg-light-surface-container-low">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-9 h-9 rounded-DEFAULT object-cover border border-light-outline-variant" />
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Tempo Carbon Runner
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          <span data-design-text-token="mono-sm">
                            CS-SPT-108
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm" data-design-text-token="label-sm">
                            Low Stock
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low border border-light-outline-variant px-2 py-1">
                            <button type="button" className="stock-dec w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container" aria-label="Decrease stock">
                              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                remove
                              </span>
                            </button>
                            <span className="stock-val w-8 text-center font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                              5
                            </span>
                            <button type="button" className="stock-inc w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container" aria-label="Increase stock">
                              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                add
                              </span>
                            </button>
                          </div>
                        </td>
                      </tr>
                      <tr className="hover:bg-light-surface-container-low">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <img src="/assets/generated/product-tote.jpg" alt="Weekend Leather Tote" className="w-9 h-9 rounded-DEFAULT object-cover border border-light-outline-variant" />
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Weekend Leather Tote
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          <span data-design-text-token="mono-sm">
                            CS-FSH-087
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm" data-design-text-token="label-sm">
                            Low Stock
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low border border-light-outline-variant px-2 py-1">
                            <button type="button" className="stock-dec w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container" aria-label="Decrease stock">
                              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                remove
                              </span>
                            </button>
                            <span className="stock-val w-8 text-center font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                              7
                            </span>
                            <button type="button" className="stock-inc w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container" aria-label="Increase stock">
                              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                add
                              </span>
                            </button>
                          </div>
                        </td>
                      </tr>
                      <tr className="hover:bg-light-surface-container-low">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-9 h-9 rounded-DEFAULT object-cover border border-light-outline-variant" />
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Merino Wool Overshirt
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          <span data-design-text-token="mono-sm">
                            CS-FSH-042
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                            Healthy
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low border border-light-outline-variant px-2 py-1">
                            <button type="button" className="stock-dec w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container" aria-label="Decrease stock">
                              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                remove
                              </span>
                            </button>
                            <span className="stock-val w-8 text-center font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                              42
                            </span>
                            <button type="button" className="stock-inc w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container" aria-label="Increase stock">
                              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                add
                              </span>
                            </button>
                          </div>
                        </td>
                      </tr>
                      <tr className="hover:bg-light-surface-container-low">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <img src="/assets/stitch-image-3.jpg" alt="Studio ANC Headphones" className="w-9 h-9 rounded-DEFAULT object-cover border border-light-outline-variant" />
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Studio ANC Headphones
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          <span data-design-text-token="mono-sm">
                            CS-ELC-214
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                            Healthy
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low border border-light-outline-variant px-2 py-1">
                            <button type="button" className="stock-dec w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container" aria-label="Decrease stock">
                              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                remove
                              </span>
                            </button>
                            <span className="stock-val w-8 text-center font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                              68
                            </span>
                            <button type="button" className="stock-inc w-6 h-6 rounded-full inline-flex items-center justify-center hover:bg-light-surface-container" aria-label="Increase stock">
                              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                add
                              </span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-5">
                <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                  Inventory History
                </h2>
                <div className="flex flex-col gap-4">
                  <div className="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex items-start justify-between gap-3">
                    <div>
                      <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Merino Wool Overshirt
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Restocked by Maya Lin · Dec 04
                      </p>
                    </div>
                    <span className="font-mono text-mono-sm text-success tabular-nums shrink-0" data-design-text-token="mono-sm">
                      +24
                    </span>
                  </div>
                  <div className="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex items-start justify-between gap-3">
                    <div>
                      <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Tempo Carbon Runner
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Order #CS-4920 · Dec 04
                      </p>
                    </div>
                    <span className="font-mono text-mono-sm text-light-error tabular-nums shrink-0" data-design-text-token="mono-sm">
                      -3
                    </span>
                  </div>
                  <div className="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex items-start justify-between gap-3">
                    <div>
                      <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Studio ANC Headphones
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Cycle count verified · Dec 03
                      </p>
                    </div>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0" data-design-text-token="mono-sm">
                      68
                    </span>
                  </div>
                </div>
              </aside>
            </div>
          </main>
        </div>
      </div>
    </>
  )
}
