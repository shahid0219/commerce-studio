import { Link } from 'react-router-dom'

export default function ShoppingBag() {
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
              <Link to="/orders" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change" data-design-text-token="label-lg">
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
                <span id="bag-count-badge" data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" aria-hidden="true" className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 rounded-full bg-light-primary text-light-on-primary font-mono tabular-nums">
                  <span className="text-label-sm" data-design-text-token="label-sm">
                    3
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </header>
        <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
              Shopping Bag
            </h1>
            <Link to="/search" className="font-label text-label-md text-light-primary hover:underline" data-design-text-token="label-md">
              Continue shopping
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <section className="lg:col-span-8 flex flex-col gap-4">
              <article data-price="215" className="bag-item bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <Link to="/product" className="w-24 h-24 rounded-DEFAULT overflow-hidden bg-light-surface-container-low shrink-0 border border-light-outline-variant">
                    <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                      Fashion &amp; Clothing
                    </span>
                    <Link to="/product" className="font-headline text-headline-sm text-light-on-surface hover:text-light-primary" data-design-text-token="headline-sm">
                      Merino Wool Overshirt
                    </Link>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Warm Ochre · Size M
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-5 self-end sm:self-center">
                  <div className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-1.5 py-1">
                    <button type="button" className="item-minus w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container" aria-label="Decrease quantity">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        remove
                      </span>
                    </button>
                    <span className="item-qty w-8 text-center font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      1
                    </span>
                    <button type="button" className="item-plus w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container" aria-label="Increase quantity">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                  <span className="item-total font-mono text-mono-md text-light-on-surface tabular-nums w-20 text-right" data-design-text-token="mono-md">
                    $215.00
                  </span>
                  <button type="button" className="item-remove text-light-on-surface-variant hover:text-light-error transition-colors duration-state-change ease-state-change" aria-label="Remove Merino Wool Overshirt">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      delete
                    </span>
                  </button>
                </div>
              </article>
              <article data-price="289" className="bag-item bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <Link to="/product" className="w-24 h-24 rounded-DEFAULT overflow-hidden bg-light-surface-container-low shrink-0 border border-light-outline-variant">
                    <img src="/assets/stitch-image-3.jpg" alt="Studio ANC Headphones" className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                      Electronics &amp; Gadgets
                    </span>
                    <Link to="/product" className="font-headline text-headline-sm text-light-on-surface hover:text-light-primary" data-design-text-token="headline-sm">
                      Studio ANC Headphones
                    </Link>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Brushed Bronze · Wireless
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-5 self-end sm:self-center">
                  <div className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-1.5 py-1">
                    <button type="button" className="item-minus w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container" aria-label="Decrease quantity">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        remove
                      </span>
                    </button>
                    <span className="item-qty w-8 text-center font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      1
                    </span>
                    <button type="button" className="item-plus w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container" aria-label="Increase quantity">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                  <span className="item-total font-mono text-mono-md text-light-on-surface tabular-nums w-20 text-right" data-design-text-token="mono-md">
                    $289.00
                  </span>
                  <button type="button" className="item-remove text-light-on-surface-variant hover:text-light-error transition-colors duration-state-change ease-state-change" aria-label="Remove Studio ANC Headphones">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      delete
                    </span>
                  </button>
                </div>
              </article>
              <article data-price="178" className="bag-item bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <Link to="/product" className="w-24 h-24 rounded-DEFAULT overflow-hidden bg-light-surface-container-low shrink-0 border border-light-outline-variant">
                    <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                      Sports &amp; Fitness
                    </span>
                    <Link to="/product" className="font-headline text-headline-sm text-light-on-surface hover:text-light-primary" data-design-text-token="headline-sm">
                      Tempo Carbon Runner
                    </Link>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Terracotta Cream · US 10
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-5 self-end sm:self-center">
                  <div className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-1.5 py-1">
                    <button type="button" className="item-minus w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container" aria-label="Decrease quantity">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        remove
                      </span>
                    </button>
                    <span className="item-qty w-8 text-center font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      1
                    </span>
                    <button type="button" className="item-plus w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container" aria-label="Increase quantity">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                  <span className="item-total font-mono text-mono-md text-light-on-surface tabular-nums w-20 text-right" data-design-text-token="mono-md">
                    $178.00
                  </span>
                  <button type="button" className="item-remove text-light-on-surface-variant hover:text-light-error transition-colors duration-state-change ease-state-change" aria-label="Remove Tempo Carbon Runner">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      delete
                    </span>
                  </button>
                </div>
              </article>
            </section>
            <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                Order Summary
              </h2>
              <div className="flex flex-col gap-2">
                <label htmlFor="coupon-input" className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                  Promo code (try AUTUMN15)
                </label>
                <div className="flex items-center gap-2">
                  <input id="coupon-input" type="text" placeholder="AUTUMN15" className="flex-1 px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  <button id="apply-coupon-btn" type="button" className="px-4 py-2 rounded-full bg-ink text-on-ink font-label text-label-md hover:opacity-90 shrink-0">
                    <span data-design-text-token="label-md">
                      Apply
                    </span>
                  </button>
                </div>
                <p id="coupon-status" className="hidden font-body text-body-sm text-success" data-design-text-token="body-sm">
                  AUTUMN15 applied (15% off)
                </p>
              </div>
              <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                    Subtotal
                  </span>
                  <span id="bag-subtotal" className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                    $682.00
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                    Express Shipping
                  </span>
                  <span className="font-mono text-mono-md text-success tabular-nums" data-design-text-token="mono-md">
                    Free
                  </span>
                </div>
                <div id="discount-row" className="hidden flex items-center justify-between">
                  <span className="font-body text-body-md text-success" data-design-text-token="body-md">
                    Discount (15%)
                  </span>
                  <span id="bag-discount" className="font-mono text-mono-md text-success tabular-nums" data-design-text-token="mono-md">
                    -$0.00
                  </span>
                </div>
                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                    Estimated Total
                  </span>
                  <span id="bag-total" className="font-headline text-headline-md text-light-on-surface tabular-nums" data-design-text-token="headline-md">
                    $682.00
                  </span>
                </div>
              </div>
              <Link to="/checkout" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change ease-state-change shrink-0">
                <span className="text-label-lg" data-design-text-token="label-lg">
                  Proceed to Checkout
                </span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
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
