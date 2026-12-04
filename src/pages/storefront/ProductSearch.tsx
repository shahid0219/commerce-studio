import { Link } from 'react-router-dom'

export default function ProductSearch() {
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
              <Link to="/search" className="font-label text-label-lg text-light-primary" data-design-text-token="label-lg">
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
          <section className="flex flex-col gap-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
                  Catalog Search
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                  Browse apparel, training gear, and studio electronics.
                </p>
              </div>
              <div className="relative w-full md:w-96">
                <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col">
                  <span className="sr-only font-label text-label-md" data-design-text-token="label-md">
                    Search catalog
                  </span>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">
                      search
                    </span>
                    <input id="catalog-search-input" type="search" placeholder="Search merino, runner, ANC, keyboard..." className="w-full pl-10 pr-4 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none" />
                  </div>
                </label>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                    Suggestions:
                  </span>
                  <button type="button" data-suggest="Merino" className="suggest-chip px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container">
                    <span data-design-text-token="label-sm">
                      Merino
                    </span>
                  </button>
                  <button type="button" data-suggest="Runner" className="suggest-chip px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container">
                    <span data-design-text-token="label-sm">
                      Runner
                    </span>
                  </button>
                  <button type="button" data-suggest="ANC" className="suggest-chip px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container">
                    <span data-design-text-token="label-sm">
                      ANC
                    </span>
                  </button>
                  <button type="button" data-suggest="Keyboard" className="suggest-chip px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container">
                    <span data-design-text-token="label-sm">
                      Keyboard
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Filters
                </h2>
                <button id="reset-filters-btn" type="button" className="font-label text-label-sm text-light-primary hover:underline">
                  <span data-design-text-token="label-sm">
                    Reset all
                  </span>
                </button>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                  Category
                </h3>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="radio" name="cat-filter" defaultValue="all" defaultChecked className="text-light-primary border-light-outline focus:ring-light-primary" />
                  <span className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
                    All Categories (6)
                  </span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="radio" name="cat-filter" defaultValue="fashion" className="text-light-primary border-light-outline focus:ring-light-primary" />
                  <span className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
                    Fashion &amp; Clothing (2)
                  </span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="radio" name="cat-filter" defaultValue="sports" className="text-light-primary border-light-outline focus:ring-light-primary" />
                  <span className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
                    Sports &amp; Fitness (2)
                  </span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="radio" name="cat-filter" defaultValue="electronics" className="text-light-primary border-light-outline focus:ring-light-primary" />
                  <span className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
                    Electronics &amp; Gadgets (2)
                  </span>
                </label>
              </div>
              <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Max Price
                  </h3>
                  <span id="price-cap-label" className="font-mono text-mono-sm text-light-primary tabular-nums" data-design-text-token="mono-sm">
                    $400
                  </span>
                </div>
                <input id="price-range-slider" type="range" min="100" max="400" step="25" defaultValue="400" className="w-full accent-light-primary" />
                <div className="flex items-center justify-between font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  <span>
                    $100
                  </span>
                  <span>
                    $400
                  </span>
                </div>
              </div>
              <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
                <h3 className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                  Availability
                </h3>
                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
                    In stock only
                  </span>
                  <input type="checkbox" defaultChecked className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
                </label>
              </div>
            </aside>
            <section className="lg:col-span-9 flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-light-surface-container-low border border-light-outline-variant rounded-lg px-5 py-3">
                <p id="results-count" className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
                  Showing 6 products
                </p>
                <div className="flex items-center gap-2.5">
                  <label htmlFor="sort-select" className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                    Sort by
                  </label>
                  <select id="sort-select" className="px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
                    <option value="featured">
                      Featured
                    </option>
                    <option value="price-asc">
                      Price: Low to High
                    </option>
                    <option value="price-desc">
                      Price: High to Low
                    </option>
                  </select>
                </div>
              </div>
              <div id="catalog-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
                <article data-cat="fashion" data-price="215" data-name="Merino Wool Overshirt" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="catalog-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                  <Link to="/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                    <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-full h-full object-cover" />
                  </Link>
                  <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                    <div className="flex flex-col gap-2">
                      <header className="flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                            Fashion &amp; Clothing
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-md">
                            $215.00
                          </span>
                        </div>
                        <Link to="/product" className="font-headline text-headline-sm text-light-on-surface hover:text-light-primary" data-design-text-token="headline-sm">
                          Merino Wool Overshirt
                        </Link>
                      </header>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Double-faced Italian merino with horn buttons.
                      </p>
                    </div>
                    <footer>
                      <button type="button" className="add-bag-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                        <span className="font-label text-label-md" data-design-text-token="label-md">
                          Add to Bag
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
                <article data-cat="sports" data-price="178" data-name="Tempo Carbon Runner" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="catalog-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                  <Link to="/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                    <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-full h-full object-cover" />
                  </Link>
                  <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                    <div className="flex flex-col gap-2">
                      <header className="flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                            Sports &amp; Fitness
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-md">
                            $178.00
                          </span>
                        </div>
                        <Link to="/product" className="font-headline text-headline-sm text-light-on-surface hover:text-light-primary" data-design-text-token="headline-sm">
                          Tempo Carbon Runner
                        </Link>
                      </header>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Nitrogen-infused midsole with breathable knit upper.
                      </p>
                    </div>
                    <footer>
                      <button type="button" className="add-bag-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                        <span className="font-label text-label-md" data-design-text-token="label-md">
                          Add to Bag
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
                <article data-cat="electronics" data-price="289" data-name="Studio ANC Headphones" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="catalog-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                  <Link to="/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                    <img src="/assets/stitch-image-1.jpg" alt="Studio ANC Headphones" className="w-full h-full object-cover" />
                  </Link>
                  <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                    <div className="flex flex-col gap-2">
                      <header className="flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                            Electronics &amp; Gadgets
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-md">
                            $289.00
                          </span>
                        </div>
                        <Link to="/product" className="font-headline text-headline-sm text-light-on-surface hover:text-light-primary" data-design-text-token="headline-sm">
                          Studio ANC Headphones
                        </Link>
                      </header>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Brushed bronze yoke with 42-hour spatial playback.
                      </p>
                    </div>
                    <footer>
                      <button type="button" className="add-bag-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                        <span className="font-label text-label-md" data-design-text-token="label-md">
                          Add to Bag
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
                <article data-cat="electronics" data-price="195" data-name="Tactile 65% Keyboard" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="catalog-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                  <Link to="/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                    <img src="/assets/stitch-image-4.jpg" alt="Tactile 65% Mechanical Keyboard" className="w-full h-full object-cover" />
                  </Link>
                  <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                    <div className="flex flex-col gap-2">
                      <header className="flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                            Electronics &amp; Gadgets
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-md">
                            $195.00
                          </span>
                        </div>
                        <Link to="/product" className="font-headline text-headline-sm text-light-on-surface hover:text-light-primary" data-design-text-token="headline-sm">
                          Tactile 65% Keyboard
                        </Link>
                      </header>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        CNC aluminum chassis with hot-swappable tactile switches.
                      </p>
                    </div>
                    <footer>
                      <button type="button" className="add-bag-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                        <span className="font-label text-label-md" data-design-text-token="label-md">
                          Add to Bag
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
                <article data-cat="fashion" data-price="260" data-name="Weekend Leather Tote" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="catalog-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                  <Link to="/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                    <img src="/assets/generated/product-tote.jpg" alt="Weekend Leather Tote" className="w-full h-full object-cover" />
                  </Link>
                  <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                    <div className="flex flex-col gap-2">
                      <header className="flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                            Fashion &amp; Clothing
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-md">
                            $260.00
                          </span>
                        </div>
                        <Link to="/product" className="font-headline text-headline-sm text-light-on-surface hover:text-light-primary" data-design-text-token="headline-sm">
                          Weekend Leather Tote
                        </Link>
                      </header>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Full-grain cognac leather and waxed canvas carryall.
                      </p>
                    </div>
                    <footer>
                      <button type="button" className="add-bag-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                        <span className="font-label text-label-md" data-design-text-token="label-md">
                          Add to Bag
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
                <article data-cat="sports" data-price="110" data-name="Cast-Iron Kettlebell 16kg" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="catalog-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                  <Link to="/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                    <img src="/assets/stitch-image-2.jpg" alt="Cast-Iron Kettlebell 16kg" className="w-full h-full object-cover" />
                  </Link>
                  <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                    <div className="flex flex-col gap-2">
                      <header className="flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                            Sports &amp; Fitness
                          </span>
                          <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-md">
                            $110.00
                          </span>
                        </div>
                        <Link to="/product" className="font-headline text-headline-sm text-light-on-surface hover:text-light-primary" data-design-text-token="headline-sm">
                          Cast-Iron Kettlebell 16kg
                        </Link>
                      </header>
                      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        Precision-cast matte finish with brushed steel handle.
                      </p>
                    </div>
                    <footer>
                      <button type="button" className="add-bag-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                        <span className="font-label text-label-md" data-design-text-token="label-md">
                          Add to Bag
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
              </div>
            </section>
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
