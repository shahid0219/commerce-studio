import { Link } from 'react-router-dom'

export default function OrderHistory() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <div className="bg-ink text-on-ink px-page-margin py-2 text-center">
          <p className="font-body text-body-sm" data-design-text-token="body-sm">
             Free express shipping on orders over $150 · Same-day dispatch before 2:00 PM 
          </p>
        </div>
        <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-page-margin h-16 flex items-center justify-between gap-6">
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  storefront
                </span>
              </span>
              <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                Commerce Studio
              </span>
            </Link>
            <nav aria-label="Product categories" className="hidden lg:flex items-center gap-6">
              <Link to="/" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change" data-design-text-token="label-lg">
                Home
              </Link>
              <Link to="/search" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change" data-design-text-token="label-lg">
                Catalog
              </Link>
              <Link to="/product" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change" data-design-text-token="label-lg">
                Featured
              </Link>
              <Link to="/orders" className="font-label text-label-lg text-light-primary" data-design-text-token="label-lg">
                Orders
              </Link>
            </nav>
            <div className="flex items-center gap-3 shrink-0">
              <Link to="/orders" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" aria-label="Customer account and orders" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  person
                </span>
              </Link>
              <Link to="/bag" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" aria-label="Open shopping bag, 3 items" className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  shopping_bag
                </span>
                <span data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" aria-hidden="true" className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 rounded-full bg-light-primary text-light-on-primary font-mono tabular-nums">
                  <span className="text-label-sm" data-design-text-token="label-sm">
                    3
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </header>
        <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
          <section className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-ink text-on-ink flex items-center justify-center font-headline text-headline-sm" data-design-text-token="headline-sm">
                ER
              </div>
              <div>
                <h1 className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
                  Elena Rostova
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                  elena.rostova@studio.co · Member since 2024
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/search" className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change ease-state-change shrink-0">
                <span data-design-text-token="label-md">
                  Browse Catalog
                </span>
              </Link>
            </div>
          </section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <section className="lg:col-span-7 flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                Previous Purchases
              </h2>
              <article data-order="#CS-4921" data-status="In Transit" data-tracking="1Z999AA10123456784" data-total="$289.00" className="order-card bg-light-surface-container-lowest border-2 border-light-primary rounded-lg p-5 flex flex-col gap-4 cursor-pointer">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      #CS-4921
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Placed Dec 04, 2026
                    </span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm" data-design-text-token="label-sm">
                    In Transit
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src="/assets/stitch-image-1.jpg" alt="Studio ANC Headphones" className="w-14 h-14 rounded-DEFAULT object-cover border border-light-outline-variant" />
                    <div>
                      <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Studio ANC Headphones
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Brushed Bronze · Qty 1
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                    $289.00
                  </span>
                </div>
              </article>
              <article data-order="#CS-4889" data-status="Delivered" data-tracking="1Z999AA10098412201" data-total="$393.00" className="order-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4 cursor-pointer hover:bg-light-surface-container-low">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      #CS-4889
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Placed Nov 22, 2026
                    </span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                    Delivered
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-14 h-14 rounded-DEFAULT object-cover border border-light-outline-variant" />
                    <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-14 h-14 rounded-DEFAULT object-cover border border-light-outline-variant" />
                    <div>
                      <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Merino Wool Overshirt + 1 item
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Delivered Nov 25, 2026
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                    $393.00
                  </span>
                </div>
              </article>
              <article data-order="#CS-4812" data-status="Delivered" data-tracking="1Z999AA10077231044" data-total="$195.00" className="order-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4 cursor-pointer hover:bg-light-surface-container-low">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      #CS-4812
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Placed Nov 08, 2026
                    </span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                    Delivered
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src="/assets/stitch-image-4.jpg" alt="Tactile 65% Keyboard" className="w-14 h-14 rounded-DEFAULT object-cover border border-light-outline-variant" />
                    <div>
                      <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Tactile 65% Keyboard
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Delivered Nov 11, 2026
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                    $195.00
                  </span>
                </div>
              </article>
            </section>
            <aside className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                    Order Details
                  </span>
                  <h2 id="detail-order-id" className="font-headline text-headline-md text-light-on-surface tabular-nums" data-design-text-token="headline-md">
                    #CS-4921
                  </h2>
                </div>
                <span id="detail-status-badge" className="inline-flex items-center px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm" data-design-text-token="label-sm">
                  In Transit
                </span>
              </div>
              <div className="p-4 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                    UPS Express Tracking
                  </span>
                  <span id="detail-tracking" className="font-mono text-mono-sm text-light-on-surface tabular-nums" data-design-text-token="mono-sm">
                    1Z999AA10123456784
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">
                  Estimated arrival: Tomorrow by 6:00 PM
                </p>
              </div>
              <div className="flex flex-col gap-4 pl-2">
                <div className="flex items-start gap-3">
                  <span className="w-3 h-3 mt-1 rounded-full bg-success shrink-0"></span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Order Placed
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Dec 04, 12:14 PM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-3 h-3 mt-1 rounded-full bg-success shrink-0"></span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Dispatched from San Francisco Hub
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Dec 04, 2:40 PM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-3 h-3 mt-1 rounded-full bg-light-primary shrink-0"></span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      In Transit to Destination
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Oakland Regional Facility
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-3 h-3 mt-1 rounded-full bg-light-outline-variant shrink-0"></span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">
                      Out for Delivery
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      742 Valencia Street, San Francisco, CA
                    </p>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                  Order Total
                </span>
                <span id="detail-total" className="font-headline text-headline-sm text-light-on-surface tabular-nums" data-design-text-token="headline-sm">
                  $289.00
                </span>
              </div>
              <Link to="/product" className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-ink text-on-ink font-label text-label-md hover:opacity-90 shrink-0">
                <span data-design-text-token="label-md">
                  Buy Items Again
                </span>
              </Link>
            </aside>
          </div>
        </main>
        <footer className="bg-light-surface-container-low border-t border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-page-margin py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  storefront
                </span>
              </span>
              <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                Commerce Studio
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Link to="/" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">
                Home
              </Link>
              <Link to="/search" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">
                Catalog
              </Link>
              <Link to="/bag" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">
                Shopping Bag
              </Link>
              <Link to="/orders" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">
                Order History
              </Link>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
              Powered by Commerce Studio
            </p>
          </div>
        </footer>
      </div>
    </>
  )
}
