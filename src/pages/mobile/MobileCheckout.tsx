import { Link } from 'react-router-dom'

export default function MobileCheckout() {
  return (
    <>
      <div className="min-h-[884px] flex flex-col max-w-md mx-auto">
        <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant px-4 h-14 flex items-center justify-between gap-3">
          <Link to="/mobile/bag" aria-label="Back to Bag" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <h1 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
            Checkout
          </h1>
          <span className="material-symbols-outlined text-[20px] text-success" aria-label="Encrypted Checkout">
            lock
          </span>
        </header>
        <main className="flex-1 px-4 py-4 flex flex-col gap-4">
          <section className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-4 flex items-center justify-between">
            <div>
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                3 items in bag
              </span>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Free express shipping
              </p>
            </div>
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums" data-design-text-token="headline-md">
              $682.00
            </span>
          </section>
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
              Contact &amp; Shipping
            </h2>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                Email
              </span>
              <input type="email" defaultValue="elena.rostova@studio.co" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-body-md" />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                Full name
              </span>
              <input type="text" defaultValue="Elena Rostova" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-body-md" />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                Street address
              </span>
              <input type="text" defaultValue="742 Valencia St, San Francisco, CA" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-body-md" />
            </label>
          </section>
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-2.5">
            <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
              Delivery
            </h2>
            <label className="p-3 rounded-DEFAULT border-2 border-light-primary bg-light-surface-container-low flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <input type="radio" name="mob-del" defaultChecked className="text-light-primary focus:ring-light-primary" />
                <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                  Express Courier
                </span>
              </span>
              <span className="font-mono text-mono-sm text-success" data-design-text-token="mono-sm">
                Free
              </span>
            </label>
            <label className="p-3 rounded-DEFAULT border border-light-outline-variant flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <input type="radio" name="mob-del" className="text-light-primary focus:ring-light-primary" />
                <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                  Same-Day Local
                </span>
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface" data-design-text-token="mono-sm">
                $18.00
              </span>
            </label>
          </section>
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
              Payment
            </h2>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" className="py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                <span data-design-text-token="label-sm">
                  Card
                </span>
              </button>
              <button type="button" className="py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm">
                <span data-design-text-token="label-sm">
                  Apple Pay
                </span>
              </button>
              <button type="button" className="py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm">
                <span data-design-text-token="label-sm">
                  Shop Pay
                </span>
              </button>
            </div>
            <input type="text" aria-label="Card number" defaultValue="4242 •••• •••• 4242" className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md" />
          </section>
        </main>
        <div className="sticky bottom-0 z-30 bg-light-surface border-t border-light-outline-variant p-4">
          <Link to="/mobile/orders" className="w-full inline-flex items-center justify-center py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shrink-0">
            <span data-design-text-token="label-lg">
              Place Order · $682.00
            </span>
          </Link>
        </div>
      </div>
    </>
  )
}
