import { AdminFrame } from '../../components/AdminShell'

export default function AdminCustomers() {
  return (
    <>
      <AdminFrame>
          <header className="sticky top-0 z-20 border-b border-light-outline-variant bg-light-surface/85 backdrop-blur-xl px-4 md:px-8 h-16 flex items-center justify-between gap-4">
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
            <section className="lg:col-span-7 surface overflow-hidden">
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
                      <th scope="col" className="table-head-cell">
                        <span data-design-text-token="label-md">
                          Customer
                        </span>
                      </th>
                      <th scope="col" className="table-head-cell">
                        <span data-design-text-token="label-md">
                          Location
                        </span>
                      </th>
                      <th scope="col" className="table-head-cell text-right">
                        <span data-design-text-token="label-md">
                          Orders
                        </span>
                      </th>
                      <th scope="col" className="table-head-cell text-right">
                        <span data-design-text-token="label-md">
                          Total Spent
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    <tr className="cust-row bg-light-surface-container-low cursor-pointer" data-initials="ER" data-name="Elena Rostova" data-email="elena.rostova@studio.co" data-phone="+91 98765 12345"
 data-loc="Mumbai, Maharashtra
" data-orders="6" data-spent="₹1,482.00"
 data-last="#CS-4921 · Dec 04
">
                      <td className="table-cell">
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
                      <td className="table-cell font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Mumbai, Maharashtra

                        </span>
                      </td>
                      <td className="table-cell font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          6
                        </span>
                      </td>
                      <td className="table-cell font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          ₹1,482.00

                        </span>
                      </td>
                    </tr>
                    <tr className="cust-row hover:bg-light-surface-container-low cursor-pointer" data-initials="MV" data-name="Marcus Vance" data-email="m.vance@northstar.io" data-phone="+91 91234 56789" data-loc="Delhi, Delhi" data-orders="4" data-spent="₹964.00"
 data-last="#CS-4920 · Dec 04">
                      <td className="table-cell">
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
                      <td className="table-cell font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Delhi, Delhi

                        </span>
                      </td>
                      <td className="table-cell font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          4
                        </span>
                      </td>
                      <td className="table-cell font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          ₹964.00

                        </span>
                      </td>
                    </tr>
                    <tr className="cust-row hover:bg-light-surface-container-low cursor-pointer" data-initials="ST" data-name="Sora Takahashi" data-email="sora@kanso.design" data-phone="+91 99887 76655" data-loc="Mumbai, Maharashtra" data-orders="9" data-spent="₹2,310.00"
 data-last="#CS-4919 · Dec 04">
                      <td className="table-cell">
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
                      <td className="table-cell font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Mumbai, Maharashtra

                        </span>
                      </td>
                      <td className="table-cell font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          9
                        </span>
                      </td>
                      <td className="table-cell font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          ₹2,310.00

                        </span>
                      </td>
                    </tr>
                    <tr className="cust-row hover:bg-light-surface-container-low cursor-pointer" data-initials="DB" data-name="Devon Brooks" data-email="devon.brooks@pace.run" data-phone="+91 87654 32109" data-loc="Bangalore, Karnataka" data-orders="3" data-spent="₹612.00"
 data-last="#CS-4918 · Dec 03">
                      <td className="table-cell">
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
                      <td className="table-cell font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Bangalore, Karnataka

                        </span>
                      </td>
                      <td className="table-cell font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          3
                        </span>
                      </td>
                      <td className="table-cell font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          ₹612.00

                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <aside className="lg:col-span-5 surface p-6 flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <span id="prof-initials" className="w-12 h-12 rounded-full bg-ink text-on-ink inline-flex items-center justify-center font-headline text-headline-sm shrink-0" data-design-text-token="headline-sm">
                  ER
                </span>
                <div>
                  <h2 id="prof-name" className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                    Elena Rostova
                  </h2>
                  <p id="prof-loc" className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    Mumbai, Maharashtra
 · VIP Tier
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
                  <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                    Lifetime Spend
                  </span>
                  <p id="prof-spent" className="font-headline text-headline-sm text-light-on-surface tabular-nums" data-design-text-token="headline-sm">
                    ₹1,482.00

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
                  +91 98765 12345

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
      </AdminFrame>
    </>
  )
}
