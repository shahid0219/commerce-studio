import { Link } from 'react-router-dom'

export default function Checkout() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-4">
            <Link to="/bag" className="inline-flex items-center gap-2 font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span data-design-text-token="label-md">
                Back to Bag
              </span>
            </Link>
            <Link to="/" className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  storefront
                </span>
              </span>
              <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                Commerce Studio
              </span>
            </Link>
            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-success shrink-0" data-design-text-token="label-sm">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                lock
              </span>
              <span className="hidden sm:inline">
                Encrypted Checkout
              </span>
            </span>
          </div>
        </header>
        <main className="flex-1 max-w-6xl w-full mx-auto px-page-margin py-gutter-xl">
          <h1 className="font-headline text-headline-lg text-light-on-surface mb-8" data-design-text-token="headline-lg">
            Checkout
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form className="lg:col-span-7 flex flex-col gap-6">
              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-4">
                <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Customer Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Email address
                    </span>
                    <input type="email" defaultValue="elena.rostova@studio.co" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Full name
                    </span>
                    <input type="text" defaultValue="Elena Rostova" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Phone number
                    </span>
                    <input type="tel" defaultValue="+1 (415) 555-0194" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  </label>
                </div>
              </section>
              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-4">
                <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Shipping Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Street address
                    </span>
                    <input type="text" defaultValue="742 Valencia Street, Apt 4B" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      City
                    </span>
                    <input type="text" defaultValue="San Francisco" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        State
                      </span>
                      <input type="text" defaultValue="CA" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        ZIP
                      </span>
                      <input type="text" defaultValue="94110" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                    </label>
                  </div>
                </div>
              </section>
              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-4">
                <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Delivery Method
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="p-4 rounded-DEFAULT border-2 border-light-primary bg-light-surface-container-low flex items-start justify-between gap-3 cursor-pointer">
                    <div className="flex items-start gap-2.5">
                      <input type="radio" name="delivery" defaultValue="0" defaultChecked className="mt-0.5 text-light-primary focus:ring-light-primary" />
                      <div>
                        <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                          Express Courier
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                          1–2 business days
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-mono-sm text-success tabular-nums" data-design-text-token="mono-sm">
                      Free
                    </span>
                  </label>
                  <label className="p-4 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest flex items-start justify-between gap-3 cursor-pointer hover:bg-light-surface-container-low">
                    <div className="flex items-start gap-2.5">
                      <input type="radio" name="delivery" defaultValue="18" className="mt-0.5 text-light-primary focus:ring-light-primary" />
                      <div>
                        <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                          Same-Day Local
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                          Arrives today by 7 PM
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums" data-design-text-token="mono-sm">
                      $18.00
                    </span>
                  </label>
                </div>
              </section>
              <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col gap-4">
                <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Payment Method
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" className="pay-tab px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                    <span data-design-text-token="label-sm">
                      Credit Card
                    </span>
                  </button>
                  <button type="button" className="pay-tab px-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm">
                    <span data-design-text-token="label-sm">
                      Apple Pay
                    </span>
                  </button>
                  <button type="button" className="pay-tab px-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm">
                    <span data-design-text-token="label-sm">
                      Shop Pay
                    </span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Card number
                    </span>
                    <input type="text" defaultValue="4242 •••• •••• 4242" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Expiration
                    </span>
                    <input type="text" defaultValue="09 / 28" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Security code
                    </span>
                    <input type="text" defaultValue="842" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  </label>
                </div>
              </section>
            </form>
            <aside className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                Order Summary
              </h2>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-12 h-12 rounded-DEFAULT object-cover border border-light-outline-variant" />
                    <div>
                      <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Merino Wool Overshirt
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Qty 1 · M
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                    $215.00
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img src="/assets/stitch-image-3.jpg" alt="Studio ANC Headphones" className="w-12 h-12 rounded-DEFAULT object-cover border border-light-outline-variant" />
                    <div>
                      <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Studio ANC Headphones
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Qty 1 · Bronze
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                    $289.00
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-12 h-12 rounded-DEFAULT object-cover border border-light-outline-variant" />
                    <div>
                      <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Tempo Carbon Runner
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Qty 1 · US 10
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                    $178.00
                  </span>
                </div>
              </div>
              <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                    Subtotal
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                    $682.00
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                    Delivery
                  </span>
                  <span id="checkout-shipping" className="font-mono text-mono-md text-success tabular-nums" data-design-text-token="mono-md">
                    Free
                  </span>
                </div>
                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                    Total
                  </span>
                  <span id="checkout-total" className="font-headline text-headline-md text-light-on-surface tabular-nums" data-design-text-token="headline-md">
                    $682.00
                  </span>
                </div>
              </div>
              <Link to="/orders" id="place-order-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change ease-state-change shrink-0">
                <span className="text-label-lg" data-design-text-token="label-lg">
                  Place Order · $682.00
                </span>
              </Link>
            </aside>
          </div>
        </main>
      </div>
    </>
  )
}
