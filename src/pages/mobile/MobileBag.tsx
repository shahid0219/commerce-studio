import { Link } from 'react-router-dom'

export default function MobileBag() {
  return (
    <>
      <div className="min-h-[884px] flex flex-col max-w-md mx-auto">
        <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant px-4 h-14 flex items-center justify-between gap-3">
          <Link to="/mobile" aria-label="Back to Storefront" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <h1 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
            Shopping Bag (3)
          </h1>
          <Link to="/mobile/orders" aria-label="Orders" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              person
            </span>
          </Link>
        </header>
        <main className="flex-1 px-4 py-4 flex flex-col gap-4">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex items-center gap-3.5">
            <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-20 h-20 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Merino Overshirt
                </h2>
                <span className="font-mono text-mono-sm text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-sm">
                  $215.00
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Warm Ochre · M
              </p>
              <div className="pt-1 flex items-center justify-between">
                <div className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-1.5 py-0.5">
                  <button type="button" aria-label="Decrease" className="w-7 h-7 inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      remove
                    </span>
                  </button>
                  <span className="w-6 text-center font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">
                    1
                  </span>
                  <button type="button" aria-label="Increase" className="w-7 h-7 inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>
                <button type="button" className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                  Remove
                </button>
              </div>
            </div>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex items-center gap-3.5">
            <img src="/assets/stitch-image-3.jpg" alt="Studio ANC Headphones" className="w-20 h-20 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Studio ANC
                </h2>
                <span className="font-mono text-mono-sm text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-sm">
                  $289.00
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Brushed Bronze
              </p>
              <div className="pt-1 flex items-center justify-between">
                <div className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-1.5 py-0.5">
                  <button type="button" aria-label="Decrease" className="w-7 h-7 inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      remove
                    </span>
                  </button>
                  <span className="w-6 text-center font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">
                    1
                  </span>
                  <button type="button" aria-label="Increase" className="w-7 h-7 inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>
                <button type="button" className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                  Remove
                </button>
              </div>
            </div>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex items-center gap-3.5">
            <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-20 h-20 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Tempo Runner
                </h2>
                <span className="font-mono text-mono-sm text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-sm">
                  $178.00
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Terracotta · US 10
              </p>
              <div className="pt-1 flex items-center justify-between">
                <div className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-1.5 py-0.5">
                  <button type="button" aria-label="Decrease" className="w-7 h-7 inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      remove
                    </span>
                  </button>
                  <span className="w-6 text-center font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">
                    1
                  </span>
                  <button type="button" aria-label="Increase" className="w-7 h-7 inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>
                <button type="button" className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                  Remove
                </button>
              </div>
            </div>
          </article>
          <section className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <input type="text" placeholder="Promo code (AUTUMN15)" className="flex-1 px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-body-md" />
              <button type="button" className="px-4 py-2.5 rounded-full bg-ink text-on-ink font-label text-label-sm shrink-0">
                <span data-design-text-token="label-sm">
                  Apply
                </span>
              </button>
            </div>
            <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                Subtotal
              </span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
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
          </section>
        </main>
        <div className="sticky bottom-0 z-30 bg-light-surface border-t border-light-outline-variant p-4">
          <Link to="/mobile/checkout" className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shrink-0">
            <span data-design-text-token="label-lg">
              Checkout · $682.00
            </span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </>
  )
}
