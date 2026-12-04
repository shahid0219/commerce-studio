import { Link } from 'react-router-dom'

export default function MobileOrders() {
  return (
    <>
      <div className="min-h-[884px] flex flex-col max-w-md mx-auto">
        <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant px-4 h-14 flex items-center justify-between gap-3">
          <Link to="/mobile" aria-label="Back to Home" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <h1 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
            Order History
          </h1>
          <Link to="/mobile/bag" aria-label="Shopping Bag" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              shopping_bag
            </span>
          </Link>
        </header>
        <main className="flex-1 px-4 py-4 flex flex-col gap-4">
          <section className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-ink text-on-ink flex items-center justify-center font-headline text-headline-sm shrink-0" data-design-text-token="headline-sm">
              ER
            </div>
            <div className="min-w-0">
              <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                Elena Rostova
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant truncate" data-design-text-token="body-sm">
                elena.rostova@studio.co
              </p>
            </div>
          </section>
          <article className="bg-light-surface-container-lowest border-2 border-light-primary rounded-lg p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                #CS-4921
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm" data-design-text-token="label-sm">
                In Transit
              </span>
            </div>
            <div className="flex items-center gap-3">
              <img src="/assets/stitch-image-1.jpg" alt="Studio ANC Headphones" className="w-14 h-14 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Studio ANC Headphones
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                  Arriving tomorrow by 6 PM
                </p>
              </div>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-md">
                $289.00
              </span>
            </div>
            <div className="p-3 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                UPS Tracking
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface tabular-nums" data-design-text-token="mono-sm">
                1Z999AA10123456784
              </span>
            </div>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                #CS-4889
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                Delivered
              </span>
            </div>
            <div className="flex items-center gap-3">
              <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-14 h-14 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Merino Overshirt + 1
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                  Delivered Nov 25, 2026
                </p>
              </div>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-md">
                $393.00
              </span>
            </div>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                #CS-4812
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                Delivered
              </span>
            </div>
            <div className="flex items-center gap-3">
              <img src="/assets/stitch-image-6.jpg" alt="Tactile 65% Keyboard" className="w-14 h-14 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Tactile 65% Keyboard
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                  Delivered Nov 11, 2026
                </p>
              </div>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-md">
                $195.00
              </span>
            </div>
          </article>
        </main>
        <nav aria-label="Bottom navigation" className="sticky bottom-0 z-30 bg-light-surface border-t border-light-outline-variant px-4 h-16 flex items-center justify-around">
          <Link to="/mobile" className="flex flex-col items-center gap-0.5 text-light-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              home
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Home
            </span>
          </Link>
          <Link to="/mobile/search" className="flex flex-col items-center gap-0.5 text-light-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              search
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Search
            </span>
          </Link>
          <Link to="/mobile/bag" className="flex flex-col items-center gap-0.5 text-light-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              shopping_bag
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Bag
            </span>
          </Link>
          <Link to="/mobile/orders" className="flex flex-col items-center gap-0.5 text-light-primary">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              person
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Orders
            </span>
          </Link>
        </nav>
      </div>
    </>
  )
}
