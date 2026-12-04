import { Link } from 'react-router-dom'

export default function CustomizationStudio() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-page-margin h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/admin" aria-label="Back to Admin Dashboard" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change ease-state-change">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
            </Link>
            <div className="flex items-center gap-2.5 min-w-0">
              <h1 className="font-headline text-headline-sm text-light-on-surface truncate" data-design-text-token="headline-sm">
                Store Customization Studio
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm shrink-0" data-design-text-token="label-sm">
                 Unsaved Draft 
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1 p-1 rounded-full bg-light-surface-container-low border border-light-outline-variant" role="group" aria-label="Preview viewport">
            <button id="preview-desktop-btn" type="button" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-sm">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                desktop_windows
              </span>
              <span data-design-text-token="label-sm">
                Desktop
              </span>
            </button>
            <button id="preview-mobile-btn" type="button" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-light-on-surface-variant hover:text-light-on-surface font-label text-label-sm">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                smartphone
              </span>
              <span data-design-text-token="label-sm">
                Mobile
              </span>
            </button>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" type="button" className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
              <span className="text-label-md" data-design-text-token="label-md">
                Save Draft
              </span>
            </button>
            <button id="publish-theme-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="button" className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change ease-state-change shrink-0">
              <span className="text-label-md" data-design-text-token="label-md">
                Publish Theme
              </span>
            </button>
          </div>
        </header>
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
          <aside className="lg:col-span-4 bg-light-surface-container-low border-r border-light-outline-variant p-6 flex flex-col gap-6">
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
              <header className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Theme &amp; Colours
                </h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant" data-design-text-token="mono-sm">
                  Terracotta
                </span>
              </header>
              <div className="grid grid-cols-2 gap-2.5">
                <button type="button" data-theme="terracotta" className="theme-preset flex items-center gap-2.5 p-2.5 rounded-DEFAULT border-2 border-light-primary bg-light-surface-container-low text-left">
                  <span className="w-5 h-5 rounded-full bg-light-primary shrink-0"></span>
                  <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                    Warm Terracotta
                  </span>
                </button>
                <button type="button" data-theme="ink" className="theme-preset flex items-center gap-2.5 p-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest text-left hover:bg-light-surface-container-low">
                  <span className="w-5 h-5 rounded-full bg-ink shrink-0"></span>
                  <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                    Slate Ink
                  </span>
                </button>
              </div>
            </section>
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                Typography
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                    Headings
                  </span>
                  <select className="w-full px-3 py-2 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
                    <option>
                      Outfit
                    </option>
                    <option>
                      Plus Jakarta Sans
                    </option>
                    <option>
                      Space Grotesk
                    </option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                    Body UI
                  </span>
                  <select className="w-full px-3 py-2 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
                    <option>
                      Instrument Sans
                    </option>
                    <option>
                      Inter
                    </option>
                    <option>
                      DM Sans
                    </option>
                  </select>
                </label>
              </div>
            </section>
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                Logo &amp; Hero Banner
              </h2>
              <div className="flex items-center justify-between gap-3 p-3 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      storefront
                    </span>
                  </span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Brand Mark
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      SVG or PNG · 120×120px
                    </p>
                  </div>
                </div>
                <button type="button" className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container">
                  <span data-design-text-token="label-sm">
                    Replace
                  </span>
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 p-3 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">
                <div className="flex items-center gap-3">
                  <img src="/assets/generated/hero-lookbook.jpg" alt="Current hero banner thumbnail" className="w-14 h-10 rounded-sm object-cover border border-light-outline-variant" />
                  <div>
                    <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                      Hero Lookbook
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      16:9 · 1920×1080px
                    </p>
                  </div>
                </div>
                <button type="button" className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container">
                  <span data-design-text-token="label-sm">
                    Upload
                  </span>
                </button>
              </div>
            </section>
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Homepage Sections
                </h2>
                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                  Toggle visibility
                </span>
              </div>
              <label className="flex items-center justify-between gap-3 p-3 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
                <span className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant" aria-hidden="true">
                    drag_indicator
                  </span>
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Lookbook Hero Banner
                  </span>
                </span>
                <input type="checkbox" defaultChecked data-section-toggle="preview-hero" className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
              </label>
              <label className="flex items-center justify-between gap-3 p-3 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
                <span className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant" aria-hidden="true">
                    drag_indicator
                  </span>
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Category Showcase Strip
                  </span>
                </span>
                <input type="checkbox" defaultChecked data-section-toggle="preview-categories" className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
              </label>
              <label className="flex items-center justify-between gap-3 p-3 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
                <span className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant" aria-hidden="true">
                    drag_indicator
                  </span>
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Featured Products Grid
                  </span>
                </span>
                <input type="checkbox" defaultChecked data-section-toggle="preview-products" className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
              </label>
            </section>
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 flex flex-col gap-3">
              <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                Grid Layout
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                <button id="layout-3col-btn" type="button" className="px-3.5 py-2 rounded-DEFAULT border-2 border-light-primary bg-light-surface-container-low font-label text-label-sm text-light-on-surface">
                  <span data-design-text-token="label-sm">
                    3-Column Grid
                  </span>
                </button>
                <button id="layout-2col-btn" type="button" className="px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-on-surface-variant hover:bg-light-surface-container-low">
                  <span data-design-text-token="label-sm">
                    2-Column Editorial
                  </span>
                </button>
              </div>
            </section>
          </aside>
          <main className="lg:col-span-8 bg-light-surface-container-high p-6 md:p-8 flex flex-col items-center">
            <div id="preview-frame" className="w-full max-w-4xl bg-light-surface border border-light-outline-variant rounded-xl overflow-hidden flex flex-col transition-transform duration-surface-enter ease-surface-enter">
              <div className="bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-2.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant"></span>
                </div>
                <div className="px-4 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface-variant" data-design-text-token="mono-sm">
                   shop.commercestudio.io 
                </div>
                <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                  Live Preview
                </span>
              </div>
              <div className="bg-light-surface border-b border-light-outline-variant px-6 h-14 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span id="preview-brand-badge" className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      storefront
                    </span>
                  </span>
                  <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                    Commerce Studio
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-5">
                  <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                    Fashion
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                    Sports
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                    Electronics
                  </span>
                </div>
                <span className="material-symbols-outlined text-[18px] text-light-on-surface" aria-hidden="true">
                  shopping_bag
                </span>
              </div>
              <div className="p-6 flex flex-col gap-6">
                <div id="preview-hero" className="relative rounded-lg overflow-hidden bg-ink">
                  <img src="/assets/generated/hero-lookbook.jpg" alt="Storefront hero preview" className="w-full h-56 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent flex items-end p-6">
                    <div className="flex flex-col gap-2 max-w-md">
                      <h3 className="font-display text-display-md-mobile text-on-ink" data-design-text-token="display-md-mobile">
                        Autumn Gear, Built for Motion
                      </h3>
                      <span id="preview-hero-cta" className="inline-flex w-fit items-center px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm" data-design-text-token="label-sm">
                         Shop Autumn Edit 
                      </span>
                    </div>
                  </div>
                </div>
                <div id="preview-categories" className="grid grid-cols-3 gap-3">
                  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-DEFAULT p-3 flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                      Fashion &amp; Clothing
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
                      arrow_forward
                    </span>
                  </div>
                  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-DEFAULT p-3 flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                      Sports &amp; Fitness
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
                      arrow_forward
                    </span>
                  </div>
                  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-DEFAULT p-3 flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                      Electronics
                    </span>
                    <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
                      arrow_forward
                    </span>
                  </div>
                </div>
                <div id="preview-products" className="flex flex-col gap-3">
                  <h4 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                    Featured Products
                  </h4>
                  <div id="preview-product-grid" className="grid grid-cols-3 gap-4">
                    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-DEFAULT overflow-hidden">
                      <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-full h-32 object-cover" />
                      <div className="p-3 flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Merino Overshirt
                        </span>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                          $215
                        </span>
                      </div>
                    </div>
                    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-DEFAULT overflow-hidden">
                      <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-full h-32 object-cover" />
                      <div className="p-3 flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Tempo Runner
                        </span>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                          $178
                        </span>
                      </div>
                    </div>
                    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-DEFAULT overflow-hidden">
                      <img src="/assets/stitch-image-1.jpg" alt="Studio ANC Headphones" className="w-full h-32 object-cover" />
                      <div className="p-3 flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">
                          Studio ANC
                        </span>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                          $289
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  )
}
