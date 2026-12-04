import { Link } from 'react-router-dom'

export default function StorefrontHome() {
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
              <Link to="/" className="font-label text-label-lg text-light-primary" data-design-text-token="label-lg">
                All
              </Link>
              <Link to="/search" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change" data-design-text-token="label-lg">
                Fashion &amp; Clothing
              </Link>
              <Link to="/search" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change" data-design-text-token="label-lg">
                Sports &amp; Fitness
              </Link>
              <Link to="/search" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change" data-design-text-token="label-lg">
                Electronics &amp; Gadgets
              </Link>
              <Link to="/search" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change" data-design-text-token="label-lg">
                Collections
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="hidden md:flex flex-col w-64">
                <span className="sr-only font-label text-label-md" data-design-text-token="label-md">
                  Search products
                </span>
                <div className="relative flex items-center">
                  <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">
                    search
                  </span>
                  <input id="storefront-search" type="search" placeholder="Search apparel, gear, audio..." className="w-full pl-10 pr-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none transition-colors duration-state-change ease-state-change" />
                </div>
              </label>
              <Link to="/orders" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" aria-label="Customer account and orders" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  person
                </span>
              </Link>
              <Link to="/bag" id="bag-button" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" aria-label="Open shopping bag, 3 items" className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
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
        <main className="flex-1">
          <section className="max-w-7xl mx-auto px-page-margin pt-gutter-lg pb-gutter-xl">
            <div className="relative rounded-xl overflow-hidden bg-ink border border-light-outline-variant">
              <img src="/assets/generated/hero-lookbook.jpg" alt="Curated autumn essentials featuring a tailored terracotta wool coat, brushed bronze headphones, and performance sneakers" className="w-full h-[460px] md:h-[520px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-transparent flex items-end">
                <div className="p-8 md:p-12 max-w-2xl flex flex-col gap-4">
                  <span className="inline-flex w-fit items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm" data-design-text-token="label-sm">
                     Seasonal Flagship Release 
                  </span>
                  <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-display text-display-lg-mobile md:text-display-lg text-on-ink text-balance">
                    Autumn Gear, Built for Motion
                  </h1>
                  <p className="font-body text-body-lg text-on-ink/90 max-w-prose text-pretty" data-design-text-token="body-lg">
                     Tailored merino outerwear, precision training equipment, and studio-grade wireless audio—curated under one roof. 
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link to="/search" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                      <span className="text-label-lg" data-design-text-token="label-lg">
                        Shop Autumn Edit
                      </span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="categories" className="max-w-7xl mx-auto px-page-margin py-gutter-lg">
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h2 className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
                Shop by Category
              </h2>
              <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                3 curated departments
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <a href="#featured" data-category-trigger="fashion" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change h-full">
                <div className="aspect-[4/3] overflow-hidden bg-light-surface-container-low">
                  <img src="/assets/generated/product-overshirt.jpg" alt="Folded merino knitwear and tailored wool coat" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter ease-surface-enter" />
                </div>
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                      Fashion &amp; Clothing
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      148 tailored essentials
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    arrow_forward
                  </span>
                </div>
              </a>
              <a href="#featured" data-category-trigger="sports" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change h-full">
                <div className="aspect-[4/3] overflow-hidden bg-light-surface-container-low">
                  <img src="/assets/stitch-image-2.jpg" alt="Matte kettlebell, cork yoga mat, and running windbreaker" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter ease-surface-enter" />
                </div>
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                      Sports &amp; Fitness
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      94 training &amp; recovery items
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    arrow_forward
                  </span>
                </div>
              </a>
              <a href="#featured" data-category-trigger="electronics" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change h-full">
                <div className="aspect-[4/3] overflow-hidden bg-light-surface-container-low">
                  <img src="/assets/stitch-image-1.jpg" alt="Anodized headphones, mechanical keyboard, and wireless charger" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter ease-surface-enter" />
                </div>
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                      Electronics &amp; Gadgets
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      62 studio &amp; everyday devices
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                    arrow_forward
                  </span>
                </div>
              </a>
            </div>
          </section>
          <section id="featured" className="max-w-7xl mx-auto px-page-margin py-section">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
                  Featured Products
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
                  Handpicked releases across all three store categories.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter featured products">
                <button type="button" data-filter="all" className="filter-pill px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change">
                  <span data-design-text-token="label-md">
                    All Products
                  </span>
                </button>
                <button type="button" data-filter="fashion" className="filter-pill px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md transition-colors duration-state-change ease-state-change">
                  <span data-design-text-token="label-md">
                    Fashion &amp; Clothing
                  </span>
                </button>
                <button type="button" data-filter="sports" className="filter-pill px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md transition-colors duration-state-change ease-state-change">
                  <span data-design-text-token="label-md">
                    Sports &amp; Fitness
                  </span>
                </button>
                <button type="button" data-filter="electronics" className="filter-pill px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md transition-colors duration-state-change ease-state-change">
                  <span data-design-text-token="label-md">
                    Electronics &amp; Gadgets
                  </span>
                </button>
              </div>
            </div>
            <div id="product-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              <article data-category="fashion" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="product-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div className="aspect-square bg-light-surface-container-low overflow-hidden">
                  <img src="/assets/generated/product-overshirt.jpg" alt="Ochre Merino Wool Overshirt" className="w-full h-full object-cover" />
                </div>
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
                      <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                        Merino Wool Overshirt
                      </h3>
                    </header>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Double-faced Italian merino in warm ochre with horn buttons.
                    </p>
                  </div>
                  <footer>
                    <button type="button" className="add-to-bag-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                      <span className="font-label text-label-md" data-design-text-token="label-md">
                        Add to Bag
                      </span>
                    </button>
                  </footer>
                </div>
              </article>
              <article data-category="sports" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="product-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div className="aspect-square bg-light-surface-container-low overflow-hidden">
                  <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Knit Runner" className="w-full h-full object-cover" />
                </div>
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
                      <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                        Tempo Carbon Runner
                      </h3>
                    </header>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Nitrogen-infused midsole with breathable terracotta knit upper.
                    </p>
                  </div>
                  <footer>
                    <button type="button" className="add-to-bag-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                      <span className="font-label text-label-md" data-design-text-token="label-md">
                        Add to Bag
                      </span>
                    </button>
                  </footer>
                </div>
              </article>
              <article data-category="electronics" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="product-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div className="aspect-square bg-light-surface-container-low overflow-hidden">
                  <img src="/assets/stitch-image-1.jpg" alt="Studio ANC Wireless Headphones" className="w-full h-full object-cover" />
                </div>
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
                      <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                        Studio ANC Headphones
                      </h3>
                    </header>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Brushed bronze aluminum yoke with 42-hour spatial playback.
                    </p>
                  </div>
                  <footer>
                    <button type="button" className="add-to-bag-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                      <span className="font-label text-label-md" data-design-text-token="label-md">
                        Add to Bag
                      </span>
                    </button>
                  </footer>
                </div>
              </article>
              <article data-category="sports" data-component-id="card-action" data-component-type="card" data-component-variant="action" className="product-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div className="aspect-square bg-light-surface-container-low overflow-hidden">
                  <img src="/assets/generated/product-watch.jpg" alt="Apex Titanium GPS Watch" className="w-full h-full object-cover" />
                </div>
                <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                  <div className="flex flex-col gap-2">
                    <header className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                          Sports &amp; Fitness
                        </span>
                        <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0" data-design-text-token="mono-md">
                          $345.00
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                        Apex Titanium GPS Watch
                      </h3>
                    </header>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Dual-band GPS, sapphire crystal, and woven nylon trail strap.
                    </p>
                  </div>
                  <footer>
                    <button type="button" className="add-to-bag-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                      <span className="font-label text-label-md" data-design-text-token="label-md">
                        Add to Bag
                      </span>
                    </button>
                  </footer>
                </div>
              </article>
            </div>
          </section>
          <section id="collections" className="max-w-7xl mx-auto px-page-margin pb-section">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                  Bundle &amp; Save
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
                  The Weekend Training &amp; Travel Kit
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                   Pair the Tempo Carbon Runner with Studio ANC Headphones and save 15% automatically at checkout. 
                </p>
              </div>
              <button data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" type="button" className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label hover:bg-light-surface-container transition-colors duration-state-change ease-state-change">
                <span className="text-label-lg" data-design-text-token="label-lg">
                  Explore Collection
                </span>
              </button>
            </div>
          </section>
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
              <Link to="/search" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">
                Fashion &amp; Clothing
              </Link>
              <Link to="/search" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">
                Sports &amp; Fitness
              </Link>
              <Link to="/search" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">
                Electronics &amp; Gadgets
              </Link>
              <Link to="/orders" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">
                Order Tracking
              </Link>
              <Link to="/mobile" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">
                Mobile Storefront
              </Link>
              <Link to="/admin" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface" data-design-text-token="body-sm">
                Merchant Admin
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
