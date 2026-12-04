import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'

type Theme = 'terracotta' | 'ink'
type Layout = '3' | '2'
type Device = 'desktop' | 'mobile'

const themes: { key: Theme; label: string; swatch: string; accent: string; bar: string }[] = [
  {
    key: 'terracotta',
    label: 'Warm Terracotta',
    swatch: 'bg-light-primary',
    accent: 'bg-light-primary text-light-on-primary',
    bar: 'border-light-primary',
  },
  {
    key: 'ink',
    label: 'Slate Ink',
    swatch: 'bg-ink',
    accent: 'bg-ink text-on-ink',
    bar: 'border-ink',
  },
]

const headingFonts = ['Outfit', 'Plus Jakarta Sans', 'Space Grotesk']
const bodyFonts = ['Instrument Sans', 'Inter', 'DM Sans']

export default function CustomizationStudio() {
  const [theme, setTheme] = useState<Theme>('terracotta')
  const [headingFont, setHeadingFont] = useState(headingFonts[0])
  const [bodyFont, setBodyFont] = useState(bodyFonts[0])
  const [layout, setLayout] = useState<Layout>('3')
  const [device, setDevice] = useState<Device>('desktop')
  const [sections, setSections] = useState({ hero: true, categories: true, products: true })
  const [heroImage, setHeroImage] = useState('/assets/generated/hero-lookbook.jpg')
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [publishState, setPublishState] = useState<'idle' | 'publishing' | 'published'>('idle')
  const fileRef = useRef<HTMLInputElement>(null)
  const heroUrl = useRef<string | null>(null)

  useEffect(() => () => {
    if (heroUrl.current) URL.revokeObjectURL(heroUrl.current)
  }, [])

  const activeTheme = themes.find((entry) => entry.key === theme) ?? themes[0]

  function handleHeroUpload(file: File | undefined) {
    if (!file) return
    if (heroUrl.current) URL.revokeObjectURL(heroUrl.current)
    const url = URL.createObjectURL(file)
    heroUrl.current = url
    setHeroImage(url)
  }

  function saveDraft() {
    setSaveState('saving')
    window.setTimeout(() => {
      setSaveState('saved')
      window.setTimeout(() => setSaveState('idle'), 2200)
    }, 700)
  }

  function publish() {
    setPublishState('publishing')
    window.setTimeout(() => setPublishState('published'), 900)
  }

  return (
    <div className="min-h-screen bg-light-surface">
      <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <Link to="/admin" className="btn-icon h-9 w-9" aria-label="Back to dashboard">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
            </Link>
            <div>
              <p className="font-label text-label-sm uppercase tracking-[0.12em] text-light-on-surface-variant">
                Storefront
              </p>
              <h1 className="font-headline text-headline-md text-light-on-surface">
                Customization Studio
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`hidden items-center gap-1.5 rounded-full px-3 py-1 font-label text-label-sm sm:inline-flex ${
                saveState === 'saved'
                  ? 'bg-success-container text-on-success-container'
                  : 'bg-light-surface-container-high text-light-on-surface-variant'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {saveState === 'saving' ? 'Saving draft…' : saveState === 'saved' ? 'Draft saved' : 'All changes saved'}
            </span>
            <button type="button" onClick={saveDraft} className="btn-secondary btn-md" disabled={saveState === 'saving'}>
              Save draft
            </button>
            <button
              type="button"
              onClick={publish}
              disabled={publishState !== 'idle'}
              className="btn-primary btn-md disabled:opacity-70"
            >
              {publishState === 'publishing' ? 'Publishing…' : publishState === 'published' ? 'Published' : 'Publish'}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 py-6 md:px-8 lg:grid-cols-12">
        <aside className="flex flex-col gap-4 lg:col-span-4 xl:col-span-3">
          <section className="surface flex flex-col gap-3 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-light-on-surface">Palette</h2>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">{activeTheme.label}</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {themes.map((entry) => {
                const active = entry.key === theme
                return (
                  <button
                    key={entry.key}
                    type="button"
                    onClick={() => setTheme(entry.key)}
                    aria-pressed={active}
                    className={`flex items-center gap-2.5 rounded-DEFAULT border-2 p-2.5 text-left transition-[border-color,background-color,box-shadow] ${
                      active
                        ? 'border-light-primary bg-light-surface-container-low shadow-soft'
                        : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className={`h-5 w-5 shrink-0 rounded-full ${entry.swatch}`} />
                    <span className="font-label text-label-sm text-light-on-surface">{entry.label}</span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="surface flex flex-col gap-4 p-5">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Typography</h2>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">Headings</span>
              <select
                value={headingFont}
                onChange={(event) => setHeadingFont(event.target.value)}
                className="select-field w-full"
              >
                {headingFonts.map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">Body UI</span>
              <select
                value={bodyFont}
                onChange={(event) => setBodyFont(event.target.value)}
                className="select-field w-full"
              >
                {bodyFonts.map((font) => (
                  <option key={font} value={font}>
                    {font}
                  </option>
                ))}
              </select>
            </label>
          </section>

          <section className="surface flex flex-col gap-3 p-5">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Hero &amp; brand</h2>
            <div className="flex items-center justify-between gap-3 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low p-3">
              <div className="flex items-center gap-3">
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${activeTheme.accent}`}>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    storefront
                  </span>
                </span>
                <div>
                  <p className="font-label text-label-md text-light-on-surface">Brand mark</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">SVG or PNG · 120×120</p>
                </div>
              </div>
              <button type="button" className="btn-secondary btn-sm">
                Replace
              </button>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low p-3">
              <div className="flex items-center gap-3">
                <img
                  src={heroImage}
                  alt="Current hero banner"
                  className="h-10 w-14 rounded-sm border border-light-outline-variant object-cover"
                />
                <div>
                  <p className="font-label text-label-md text-light-on-surface">Hero lookbook</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">16:9 · 1920×1080</p>
                </div>
              </div>
              <button type="button" onClick={() => fileRef.current?.click()} className="btn-secondary btn-sm">
                Upload
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => handleHeroUpload(event.target.files?.[0])}
              />
            </div>
          </section>

          <section className="surface flex flex-col gap-3 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-light-on-surface">Homepage sections</h2>
              <span className="font-body text-body-sm text-light-on-surface-variant">Visibility</span>
            </div>
            {[
              { key: 'hero' as const, label: 'Lookbook hero banner' },
              { key: 'categories' as const, label: 'Category showcase' },
              { key: 'products' as const, label: 'Featured products grid' },
            ].map((section) => (
              <label
                key={section.key}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low p-3"
              >
                <span className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant" aria-hidden="true">
                    drag_indicator
                  </span>
                  <span className="font-label text-label-md text-light-on-surface">{section.label}</span>
                </span>
                <input
                  type="checkbox"
                  checked={sections[section.key]}
                  onChange={(event) =>
                    setSections((current) => ({ ...current, [section.key]: event.target.checked }))
                  }
                  className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                />
              </label>
            ))}
          </section>

          <section className="surface flex flex-col gap-3 p-5">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Grid layout</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { key: '3' as const, label: '3-column grid' },
                { key: '2' as const, label: '2-column editorial' },
              ].map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setLayout(option.key)}
                  aria-pressed={layout === option.key}
                  className={`rounded-DEFAULT border-2 px-3 py-2 font-label text-label-sm transition-colors ${
                    layout === option.key
                      ? 'border-light-primary bg-light-surface-container-low text-light-on-surface'
                      : 'border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </section>
        </aside>

        <main className="lg:col-span-8 xl:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
            <div className="flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container-low p-1">
              {[
                { key: 'desktop' as const, icon: 'desktop_windows', label: 'Desktop' },
                { key: 'mobile' as const, icon: 'smartphone', label: 'Mobile' },
              ].map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setDevice(option.key)}
                  aria-pressed={device === option.key}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-label-sm transition-colors ${
                    device === option.key
                      ? 'bg-light-surface-container-lowest text-light-on-surface shadow-soft'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {option.icon}
                  </span>
                  {option.label}
                </button>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
              Live preview
            </span>
          </div>

          <div className="flex justify-center rounded-xl bg-light-surface-container-high p-4 md:p-6">
            <div
              className={`w-full overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface shadow-float transition-[max-width] duration-500 ease-surface-enter ${
                device === 'mobile' ? 'max-w-[390px]' : 'max-w-4xl'
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-light-outline-variant" />
                  <span className="h-2.5 w-2.5 rounded-full bg-light-outline-variant" />
                  <span className="h-2.5 w-2.5 rounded-full bg-light-outline-variant" />
                </div>
                <div className="truncate rounded-full border border-light-outline-variant bg-light-surface-container-low px-4 py-1 font-mono text-mono-sm text-light-on-surface-variant">
                  shop.commercestudio.io
                </div>
                <span className="hidden font-label text-label-sm text-light-primary sm:inline">Preview</span>
              </div>

              <div
                style={{ fontFamily: `"${bodyFont}", ui-sans-serif, system-ui` }}
                className="border-b border-light-outline-variant bg-light-surface px-4 md:px-6"
              >
                <div className="flex h-14 items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${activeTheme.accent}`}>
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        storefront
                      </span>
                    </span>
                    <span
                      style={{ fontFamily: `"${headingFont}", ui-sans-serif, system-ui` }}
                      className="font-headline text-headline-sm text-light-on-surface"
                    >
                      Commerce Studio
                    </span>
                  </div>
                  <div className="hidden items-center gap-5 sm:flex">
                    {['Fashion', 'Sports', 'Electronics'].map((item, index) => (
                      <span
                        key={item}
                        className={`font-label text-label-sm ${
                          index === 0 ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <span className="material-symbols-outlined text-[18px] text-light-on-surface" aria-hidden="true">
                    shopping_bag
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-6 p-4 md:p-6">
                {sections.hero ? (
                  <div className="relative animate-fade-in overflow-hidden rounded-lg bg-ink">
                    <img
                      src={heroImage}
                      alt="Storefront hero preview"
                      className="h-52 w-full object-cover md:h-56"
                    />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-5 md:p-6">
                      <div className="flex max-w-md flex-col gap-2">
                        <h3
                          style={{ fontFamily: `"${headingFont}", ui-sans-serif, system-ui` }}
                          className="font-display text-display-md-mobile text-on-ink"
                        >
                          Autumn Gear, Built for Motion
                        </h3>
                        <span className={`inline-flex w-fit items-center rounded-full px-4 py-1.5 font-label text-label-sm ${activeTheme.accent}`}>
                          Shop Autumn Edit
                        </span>
                      </div>
                    </div>
                  </div>
                ) : null}

                {sections.categories ? (
                  <div className="grid animate-fade-in grid-cols-1 gap-3 sm:grid-cols-3">
                    {['Fashion & Clothing', 'Sports & Fitness', 'Electronics'].map((label) => (
                      <div
                        key={label}
                        className="flex items-center justify-between gap-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest p-3 transition-shadow hover:shadow-soft"
                      >
                        <span className="font-label text-label-sm text-light-on-surface">{label}</span>
                        <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
                          arrow_forward
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}

                {sections.products ? (
                  <div className="flex animate-fade-in flex-col gap-3">
                    <h4
                      style={{ fontFamily: `"${headingFont}", ui-sans-serif, system-ui` }}
                      className="font-headline text-headline-sm text-light-on-surface"
                    >
                      Featured Products
                    </h4>
                    <div className={`grid gap-4 ${layout === '3' ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
                      {products.slice(0, layout === '3' ? 3 : 2).map((product) => (
                        <div
                          key={product.id}
                          className={`overflow-hidden rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest transition-shadow hover:shadow-card ${
                            layout === '2' ? 'sm:flex' : ''
                          }`}
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className={`w-full object-cover ${layout === '2' ? 'h-32 sm:w-32' : 'h-32'}`}
                          />
                          <div className="flex flex-1 items-center justify-between gap-2 p-3">
                            <span className="font-label text-label-sm text-light-on-surface">{product.name}</span>
                            <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                              {formatPrice(product.price)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {!sections.hero && !sections.categories && !sections.products ? (
                  <p className="py-10 text-center font-body text-body-md text-light-on-surface-variant">
                    Every section is hidden. Toggle one on to see the preview.
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
