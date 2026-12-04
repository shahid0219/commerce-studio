import { Link } from 'react-router-dom'

export default function MobileHome() {
  return (
    <>
      <div className="min-h-[884px] flex flex-col max-w-md mx-auto">
        <div className="bg-ink text-on-ink px-4 py-1.5 text-center">
          <p className="font-body text-body-sm" data-design-text-token="body-sm">
            Free express shipping over $150
          </p>
        </div>
        <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
          <div className="px-4 h-14 flex items-center justify-between gap-3">
            <button id="mobile-menu-btn" type="button" aria-label="Open menu" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                menu
              </span>
            </button>
            <Link to="/mobile" className="flex items-center gap-2 shrink-0">
              <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  storefront
                </span>
              </span>
              <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                Commerce Studio
              </span>
            </Link>
            <Link to="/mobile/bag" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" aria-label="Open shopping bag, 3 items" className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant">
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
          <nav id="mobile-nav-drawer" aria-label="Mobile navigation" className="hidden border-t border-light-outline-variant bg-light-surface-container-low px-4 py-3 flex-col gap-2">
            <Link to="/mobile" className="py-2 font-label text-label-md text-light-primary" data-design-text-token="label-md">
              Home
            </Link>
            <Link to="/mobile/search" className="py-2 font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
              Search &amp; Catalog
            </Link>
            <Link to="/mobile/product" className="py-2 font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
              Featured Product
            </Link>
            <Link to="/mobile/orders" className="py-2 font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
              Order History
            </Link>
          </nav>
        </header>
        <main className="flex-1 px-4 py-4 pb-6 flex flex-col gap-5">
          <Link to="/mobile/search" className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              search
            </span>
            <span className="font-body text-body-md" data-design-text-token="body-md">
              Search apparel, gear, audio...
            </span>
          </Link>
          <section className="relative rounded-xl overflow-hidden bg-ink border border-light-outline-variant">
            <img src="/assets/generated/hero-lookbook.jpg" alt="Curated autumn essentials" className="w-full h-44 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-transparent flex items-end p-5">
              <div className="flex flex-col gap-2.5">
                <span className="inline-flex w-fit px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm" data-design-text-token="label-sm">
                  Autumn Flagship
                </span>
                <h1 className="font-display text-display-lg-mobile text-on-ink text-balance" data-design-text-token="display-lg-mobile">
                  Autumn Gear, Built for Motion
                </h1>
                <Link to="/mobile/search" className="inline-flex w-fit items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shrink-0">
                  <span data-design-text-token="label-md">
                    Shop Edit
                  </span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </section>
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
              Categories
            </h2>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <Link to="/mobile/search" className="shrink-0 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                Fashion &amp; Clothing
              </Link>
              <Link to="/mobile/search" className="shrink-0 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                Sports &amp; Fitness
              </Link>
              <Link to="/mobile/search" className="shrink-0 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                Electronics
              </Link>
            </div>
          </section>
          <section className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                Featured
              </h2>
              <Link to="/mobile/search" className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                View all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 items-stretch">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <Link to="/mobile/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                  <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-full h-full object-cover" />
                </Link>
                <div className="p-3 flex flex-col gap-2">
                  <Link to="/mobile/product" className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                    Merino Overshirt
                  </Link>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                    $215.00
                  </span>
                  <button type="button" className="add-btn w-full py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                    <span data-design-text-token="label-sm">
                      Add to Bag
                    </span>
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <Link to="/mobile/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                  <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-full h-full object-cover" />
                </Link>
                <div className="p-3 flex flex-col gap-2">
                  <Link to="/mobile/product" className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                    Tempo Runner
                  </Link>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                    $178.00
                  </span>
                  <button type="button" className="add-btn w-full py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                    <span data-design-text-token="label-sm">
                      Add to Bag
                    </span>
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <Link to="/mobile/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                  <img src="/assets/stitch-image-3.jpg" alt="Studio ANC Headphones" className="w-full h-full object-cover" />
                </Link>
                <div className="p-3 flex flex-col gap-2">
                  <Link to="/mobile/product" className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                    Studio ANC
                  </Link>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                    $289.00
                  </span>
                  <button type="button" className="add-btn w-full py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                    <span data-design-text-token="label-sm">
                      Add to Bag
                    </span>
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <Link to="/mobile/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                  <img src="/assets/generated/product-watch.jpg" alt="Apex Titanium GPS Watch" className="w-full h-full object-cover" />
                </Link>
                <div className="p-3 flex flex-col gap-2">
                  <Link to="/mobile/product" className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                    Apex GPS Watch
                  </Link>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                    $345.00
                  </span>
                  <button type="button" className="add-btn w-full py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                    <span data-design-text-token="label-sm">
                      Add to Bag
                    </span>
                  </button>
                </div>
              </article>
            </div>
          </section>
        </main>
        <nav aria-label="Bottom navigation" className="sticky bottom-0 z-30 bg-light-surface border-t border-light-outline-variant px-4 h-16 flex items-center justify-around">
          <Link to="/mobile" className="flex flex-col items-center gap-0.5 text-light-primary">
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
          <Link to="/mobile/orders" className="flex flex-col items-center gap-0.5 text-light-on-surface-variant">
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
