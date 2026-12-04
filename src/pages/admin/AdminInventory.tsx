import { AdminFrame } from '../../components/AdminShell'

export default function AdminInventory() {
  return (
    <>
      <AdminFrame>
          <header className="sticky top-0 z-20 border-b border-light-outline-variant bg-light-surface/85 backdrop-blur-xl px-4 md:px-8 h-16 flex items-center justify-between gap-4">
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
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="surface p-6 flex flex-col justify-between gap-2 h-full">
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
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="surface p-6 flex flex-col justify-between gap-2 h-full">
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
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="surface p-6 flex flex-col justify-between gap-2 h-full">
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
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="surface p-6 flex flex-col justify-between gap-2 h-full">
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
              <section className="lg:col-span-8 surface overflow-hidden">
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
                        <th scope="col" className="table-head-cell">
                          <span data-design-text-token="label-md">
                            Product
                          </span>
                        </th>
                        <th scope="col" className="table-head-cell">
                          <span data-design-text-token="label-md">
                            SKU
                          </span>
                        </th>
                        <th scope="col" className="table-head-cell">
                          <span data-design-text-token="label-md">
                            Status
                          </span>
                        </th>
                        <th scope="col" className="table-head-cell text-right">
                          <span data-design-text-token="label-md">
                            On Hand
                          </span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant">
                      <tr className="hover:bg-light-surface-container-low">
                        <td className="table-cell">
                          <div className="flex items-center gap-3">
                            <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-9 h-9 rounded-DEFAULT object-cover border border-light-outline-variant" />
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Tempo Carbon Runner
                            </span>
                          </div>
                        </td>
                        <td className="table-cell font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          <span data-design-text-token="mono-sm">
                            CS-SPT-108
                          </span>
                        </td>
                        <td className="table-cell">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm" data-design-text-token="label-sm">
                            Low Stock
                          </span>
                        </td>
                        <td className="table-cell text-right">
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
                        <td className="table-cell">
                          <div className="flex items-center gap-3">
                            <img src="/assets/generated/product-tote.jpg" alt="Weekend Leather Tote" className="w-9 h-9 rounded-DEFAULT object-cover border border-light-outline-variant" />
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Weekend Leather Tote
                            </span>
                          </div>
                        </td>
                        <td className="table-cell font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          <span data-design-text-token="mono-sm">
                            CS-FSH-087
                          </span>
                        </td>
                        <td className="table-cell">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm" data-design-text-token="label-sm">
                            Low Stock
                          </span>
                        </td>
                        <td className="table-cell text-right">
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
                        <td className="table-cell">
                          <div className="flex items-center gap-3">
                            <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-9 h-9 rounded-DEFAULT object-cover border border-light-outline-variant" />
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Merino Wool Overshirt
                            </span>
                          </div>
                        </td>
                        <td className="table-cell font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          <span data-design-text-token="mono-sm">
                            CS-FSH-042
                          </span>
                        </td>
                        <td className="table-cell">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                            Healthy
                          </span>
                        </td>
                        <td className="table-cell text-right">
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
                        <td className="table-cell">
                          <div className="flex items-center gap-3">
                            <img src="/assets/stitch-image-3.jpg" alt="Studio ANC Headphones" className="w-9 h-9 rounded-DEFAULT object-cover border border-light-outline-variant" />
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                              Studio ANC Headphones
                            </span>
                          </div>
                        </td>
                        <td className="table-cell font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          <span data-design-text-token="mono-sm">
                            CS-ELC-214
                          </span>
                        </td>
                        <td className="table-cell">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                            Healthy
                          </span>
                        </td>
                        <td className="table-cell text-right">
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
              <aside className="lg:col-span-4 surface p-6 flex flex-col gap-5">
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
      </AdminFrame>
    </>
  )
}
