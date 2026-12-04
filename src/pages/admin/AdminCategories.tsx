import { AdminFrame } from '../../components/AdminShell'

export default function AdminCategories() {
  return (
    <>
      <AdminFrame>
          <header className="sticky top-0 z-20 border-b border-light-outline-variant bg-light-surface/85 backdrop-blur-xl px-4 md:px-8 h-16 flex items-center justify-between gap-4">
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
              <article className="surface overflow-hidden flex flex-col justify-between h-full">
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
                <div className="table-cell border-t border-light-outline-variant bg-light-surface-container-low flex items-center justify-between">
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
              <article className="surface overflow-hidden flex flex-col justify-between h-full">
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
                <div className="table-cell border-t border-light-outline-variant bg-light-surface-container-low flex items-center justify-between">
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
              <article className="surface overflow-hidden flex flex-col justify-between h-full">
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
                <div className="table-cell border-t border-light-outline-variant bg-light-surface-container-low flex items-center justify-between">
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
      </AdminFrame>
    </>
  )
}
