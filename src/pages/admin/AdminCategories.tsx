import { Link } from 'react-router-dom'

export default function AdminCategories() {
  return (
    <>
      <div className="min-h-screen flex">
        <aside className="w-64 shrink-0 bg-light-surface-container-low border-r border-light-outline-variant min-h-screen hidden lg:flex flex-col justify-between p-5">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-2 px-2">
              <Link to="/admin" className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    storefront
                  </span>
                </span>
                <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Commerce Studio
                </span>
              </Link>
            </div>
            <nav aria-label="Admin navigation" className="flex flex-col gap-1">
              <Link to="/admin" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  analytics
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Sales Overview
                </span>
              </Link>
              <Link to="/admin" className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    receipt_long
                  </span>
                  <span className="font-label text-label-md" data-design-text-token="label-md">
                    Orders
                  </span>
                </span>
                <span className="font-mono text-mono-sm bg-light-surface-container-high text-light-on-surface px-2 py-0.5 rounded-full tabular-nums" data-design-text-token="mono-sm">
                  18
                </span>
              </Link>
              <Link to="/admin/products" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  inventory_2
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Products
                </span>
              </Link>
              <Link to="/admin/inventory" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  warehouse
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Inventory
                </span>
              </Link>
              <Link to="/admin/customers" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  group
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Customers
                </span>
              </Link>
              <Link to="/admin/categories" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full bg-light-primary text-light-on-primary">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  category
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Categories
                </span>
              </Link>
              <Link to="/admin/discounts" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  sell
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Discounts &amp; Coupons
                </span>
              </Link>
            </nav>
            <div className="pt-4 border-t border-light-outline-variant">
              <p className="px-3.5 mb-2 font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                Storefront
              </p>
              <Link to="/studio" className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change ease-state-change">
                <span className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                    palette
                  </span>
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Customization Studio
                  </span>
                </span>
                <span className="material-symbols-outlined text-[16px] text-light-on-surface-variant" aria-hidden="true">
                  open_in_new
                </span>
              </Link>
            </div>
          </div>
          <div className="pt-4 border-t border-light-outline-variant flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-ink text-on-ink flex items-center justify-center font-label text-label-md" data-design-text-token="label-md">
              ML
            </div>
            <div className="min-w-0">
              <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                Maya Lin
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Flagship Merchant
              </p>
            </div>
          </div>
        </aside>
        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                Categories
              </h1>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                 3 Top-Level · 9 Nested 
              </span>
            </div>
            <button id="open-cat-modal-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-ink text-on-ink font-label hover:opacity-90 transition-opacity duration-state-change ease-state-change shrink-0">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span className="text-label-md" data-design-text-token="label-md">
                New Category
              </span>
            </button>
          </header>
          <main className="flex-1 p-page-margin max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="aspect-[4/3] bg-light-surface-container-low overflow-hidden">
                    <img src="/assets/stitch-image-1.jpg" alt="Fashion &amp; Clothing" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                          Fashion &amp; Clothing
                        </h2>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                          148 products
                        </span>
                      </div>
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
                        <span className="font-label text-label-sm text-success" data-design-text-token="label-sm">
                          Visible
                        </span>
                      </label>
                    </div>
                    <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                        Nested Subcategories
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Outerwear (52)
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Knitwear (48)
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Leather Goods (48)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-light-outline-variant bg-light-surface-container-low flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    Updated 2d ago
                  </span>
                  <button type="button" className="font-label text-label-sm text-light-primary hover:underline">
                    <span data-design-text-token="label-sm">
                      Edit Category
                    </span>
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="aspect-[4/3] bg-light-surface-container-low overflow-hidden">
                    <img src="/assets/stitch-image-1.jpg" alt="Sports &amp; Fitness" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                          Sports &amp; Fitness
                        </h2>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                          94 products
                        </span>
                      </div>
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
                        <span className="font-label text-label-sm text-success" data-design-text-token="label-sm">
                          Visible
                        </span>
                      </label>
                    </div>
                    <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                        Nested Subcategories
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Running (36)
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Strength (32)
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Recovery (26)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-light-outline-variant bg-light-surface-container-low flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    Updated 5d ago
                  </span>
                  <button type="button" className="font-label text-label-sm text-light-primary hover:underline">
                    <span data-design-text-token="label-sm">
                      Edit Category
                    </span>
                  </button>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="aspect-[4/3] bg-light-surface-container-low overflow-hidden">
                    <img src="/assets/stitch-image-1.jpg" alt="Electronics &amp; Gadgets" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                          Electronics &amp; Gadgets
                        </h2>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                          62 products
                        </span>
                      </div>
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input type="checkbox" defaultChecked className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
                        <span className="font-label text-label-sm text-success" data-design-text-token="label-sm">
                          Visible
                        </span>
                      </label>
                    </div>
                    <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                        Nested Subcategories
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Audio (24)
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Peripherals (22)
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Wearables (16)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-light-outline-variant bg-light-surface-container-low flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    Updated today
                  </span>
                  <button type="button" className="font-label text-label-sm text-light-primary hover:underline">
                    <span data-design-text-token="label-sm">
                      Edit Category
                    </span>
                  </button>
                </div>
              </article>
            </section>
          </main>
        </div>
      </div>
    </>
  )
}
