import { Link } from 'react-router-dom'

export default function ProductDetail() {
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
              <Link to="/product" className="font-label text-label-lg text-light-primary" data-design-text-token="label-lg">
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
              <Link to="/bag" id="bag-link" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" aria-label="Open shopping bag, 3 items" className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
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
        <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-section">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant">
            <Link to="/" className="hover:text-light-on-surface" data-design-text-token="body-sm">
              Home
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <Link to="/search" className="hover:text-light-on-surface" data-design-text-token="body-sm">
              Fashion &amp; Clothing
            </Link>
            <span aria-hidden="true">
              /
            </span>
            <span className="text-light-on-surface" data-design-text-token="body-sm">
              Merino Wool Overshirt
            </span>
          </nav>
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="aspect-square rounded-xl overflow-hidden bg-light-surface-container-low border border-light-outline-variant">
                <img id="main-product-image" src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt front view" className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-4 gap-3">
                <button type="button" data-img="../../images/prod_coat.jpg" className="gallery-thumb aspect-square rounded-lg overflow-hidden border-2 border-light-primary bg-light-surface-container-low">
                  <img src="/assets/generated/product-overshirt.jpg" alt="Front view thumbnail" className="w-full h-full object-cover" />
                </button>
                <button type="button" data-img="../../images/prod_coat_detail1.jpg" className="gallery-thumb aspect-square rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low hover:border-light-primary">
                  <img src="/assets/generated/product-overshirt.jpg" alt="Collar and horn button detail" className="w-full h-full object-cover" />
                </button>
                <button type="button" data-img="../../images/prod_coat_detail2.jpg" className="gallery-thumb aspect-square rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low hover:border-light-primary">
                  <img src="/assets/generated/product-overshirt.jpg" alt="Back silhouette view" className="w-full h-full object-cover" />
                </button>
                <button type="button" data-img="../../images/cat_fashion.jpg" className="gallery-thumb aspect-square rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low hover:border-light-primary">
                  <img src="/assets/generated/product-overshirt-detail.jpg" alt="Editorial styling view" className="w-full h-full object-cover" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                    Fashion &amp; Clothing
                  </span>
                  <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container">
                    <span className="font-label text-label-sm" data-design-text-token="label-sm">
                      In Stock · 14 left
                    </span>
                  </span>
                </div>
                <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface" data-design-text-token="display-md">
                  Merino Wool Overshirt
                </h1>
                <div className="flex items-baseline gap-3">
                  <span className="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">
                    $215.00
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant" data-design-text-token="mono-sm">
                    SKU: CS-FSH-042
                  </span>
                </div>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-md">
                 Tailored from double-faced 420gsm Italian merino wool in warm ochre. Finished with natural horn buttons, reinforced chest pockets, and a relaxed boxy drape. 
              </p>
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Color
                  </span>
                  <span id="selected-color-label" className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    Warm Ochre
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button type="button" data-color="Warm Ochre" aria-label="Warm Ochre" className="color-swatch w-9 h-9 rounded-full bg-light-primary border-2 border-ink"></button>
                  <button type="button" data-color="Slate Ink" aria-label="Slate Ink" className="color-swatch w-9 h-9 rounded-full bg-ink border border-light-outline-variant"></button>
                  <button type="button" data-color="Alabaster Cream" aria-label="Alabaster Cream" className="color-swatch w-9 h-9 rounded-full bg-light-surface-container-high border border-light-outline-variant"></button>
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Size
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    True to size
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  <button type="button" className="size-btn py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low">
                    <span data-design-text-token="label-md">
                      XS
                    </span>
                  </button>
                  <button type="button" className="size-btn py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low">
                    <span data-design-text-token="label-md">
                      S
                    </span>
                  </button>
                  <button type="button" className="size-btn py-2.5 rounded-DEFAULT bg-light-surface-container-low border-2 border-light-primary font-label text-label-md text-light-on-surface">
                    <span data-design-text-token="label-md">
                      M
                    </span>
                  </button>
                  <button type="button" className="size-btn py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low">
                    <span data-design-text-token="label-md">
                      L
                    </span>
                  </button>
                  <button type="button" className="size-btn py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low">
                    <span data-design-text-token="label-md">
                      XL
                    </span>
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-2 py-1.5">
                    <button id="qty-minus" type="button" aria-label="Decrease quantity" className="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        remove
                      </span>
                    </button>
                    <span id="qty-value" className="w-10 text-center font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      1
                    </span>
                    <button id="qty-plus" type="button" aria-label="Increase quantity" className="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                  <button id="pdp-add-to-cart" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change ease-state-change shrink-0">
                    <span className="text-label-lg" data-design-text-token="label-lg">
                      Add to Cart
                    </span>
                  </button>
                </div>
                <Link to="/checkout" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
                  <span className="text-label-lg" data-design-text-token="label-lg">
                    Buy Now
                  </span>
                </Link>
              </div>
              <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                    local_shipping
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    Free express shipping · Arrives in 2–3 business days
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                    verified
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    30-day complimentary returns and size exchanges
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section className="pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-headline text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
                Related Products
              </h2>
              <Link to="/search" className="font-label text-label-md text-light-primary hover:underline" data-design-text-token="label-md">
                View full catalog
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <Link to="/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                  <img src="/assets/generated/product-tote.jpg" alt="Weekend Leather Tote" className="w-full h-full object-cover" />
                </Link>
                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                      Fashion &amp; Clothing
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      $260.00
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                    Weekend Leather Tote
                  </h3>
                </div>
              </article>
              <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <Link to="/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                  <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-full h-full object-cover" />
                </Link>
                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                      Sports &amp; Fitness
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      $178.00
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                    Tempo Carbon Runner
                  </h3>
                </div>
              </article>
              <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <Link to="/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                  <img src="/assets/stitch-image-3.jpg" alt="Studio ANC Headphones" className="w-full h-full object-cover" />
                </Link>
                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                      Electronics &amp; Gadgets
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      $289.00
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                    Studio ANC Headphones
                  </h3>
                </div>
              </article>
              <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <Link to="/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                  <img src="/assets/generated/product-watch.jpg" alt="Apex Titanium GPS Watch" className="w-full h-full object-cover" />
                </Link>
                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                      Sports &amp; Fitness
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                      $345.00
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                    Apex Titanium GPS Watch
                  </h3>
                </div>
              </article>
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
