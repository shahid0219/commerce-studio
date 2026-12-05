import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, products } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'
import { asset } from '../../lib/asset'

type Theme = 'terracotta' | 'ink'
type Layout = '3' | '2'
type Device = 'desktop' | 'mobile'
type SectionKey = 'hero' | 'categories' | 'products'

const themes: {
  key: Theme
  label: string
  swatch: string
  accent: string
  chip: string
}[] = [
  {
    key: 'terracotta',
    label: 'Warm Terracotta',
    swatch: 'bg-light-primary',
    accent: 'bg-light-primary text-light-on-primary',
    chip: 'bg-light-primary',
  },
  {
    key: 'ink',
    label: 'Slate Ink',
    swatch: 'bg-ink',
    accent: 'bg-ink text-on-ink',
    chip: 'bg-ink',
  },
]

const headingFonts = ['Outfit', 'Plus Jakarta Sans', 'Space Grotesk']
const bodyFonts = ['Instrument Sans', 'Inter', 'DM Sans']

function Chevron() {
  return (
    <span
      className="material-symbols-outlined text-[18px] text-light-on-surface-variant transition-transform duration-300 group-open/panel:rotate-180"
      aria-hidden="true"
    >
      expand_more
    </span>
  )
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
        checked ? 'bg-light-primary' : 'bg-light-outline-variant'
      }`}
    >
      <span
        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-soft transition-transform duration-200 ${
          checked ? 'translate-x-[18px]' : 'translate-x-[3px]'
        }`}
      />
    </button>
  )
}

export default function CustomizationStudio() {
  const [theme, setTheme] = useState<Theme>('terracotta')
  const [headingFont, setHeadingFont] = useState(headingFonts[0])
  const [bodyFont, setBodyFont] = useState(bodyFonts[0])
  const [layout, setLayout] = useState<Layout>('3')
  const [device, setDevice] = useState<Device>('desktop')
  const [sections, setSections] = useState({ hero: true, categories: true, products: true })
  const [heroImage, setHeroImage] = useState(asset('/assets/generated/hero-lookbook.jpg'))
  const [selected, setSelected] = useState<SectionKey | null>(null)
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [publishState, setPublishState] = useState<'idle' | 'publishing' | 'published'>('idle')
  const fileRef = useRef<HTMLInputElement>(null)
  const heroUrl = useRef<string | null>(null)

  useEffect(
    () => () => {
      if (heroUrl.current) URL.revokeObjectURL(heroUrl.current)
    },
    [],
  )

  const activeTheme = themes.find((entry) => entry.key === theme) ?? themes[0]
  const headingStyle = { fontFamily: `"${headingFont}", ui-sans-serif, system-ui` }
  const bodyStyle = { fontFamily: `"${bodyFont}", ui-sans-serif, system-ui` }
  const activeCount = Object.values(sections).filter(Boolean).length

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

  const sectionRing = (key: SectionKey) =>
    selected === key ? 'ring-2 ring-light-primary ring-offset-2 ring-offset-light-surface' : ''

  const sectionChip = (key: SectionKey, label: string) =>
    selected === key ? (
      <span className="pointer-events-none absolute left-3 top-0 z-20 -translate-y-1/2 rounded-full bg-light-primary px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-light-on-primary">
        {label}
      </span>
    ) : null

  return (
    <div className="flex min-h-screen flex-col bg-light-surface">
      {/* Toolbar -------------------------------------------------------- */}
      <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface/95 backdrop-blur-xl">
        <div className="flex h-14 items-center justify-between gap-3 px-4 md:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link to="/admin" className="btn-icon h-8 w-8" aria-label="Back to dashboard">
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                arrow_back
              </span>
            </Link>
            <div className="min-w-0 leading-tight">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-light-on-surface-variant">
                Storefront
                <span aria-hidden="true">/</span>
                Theme editor
              </p>
              <h1 className="truncate font-headline text-[15px] font-semibold text-light-on-surface">
                Customization Studio
              </h1>
            </div>
          </div>

          <div className="hidden items-center gap-0.5 rounded-full border border-light-outline-variant bg-light-surface-container-low p-0.5 md:flex">
            {[
              { key: 'desktop' as const, icon: 'desktop_windows', label: 'Desktop' },
              { key: 'mobile' as const, icon: 'smartphone', label: 'Mobile' },
            ].map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => setDevice(option.key)}
                aria-pressed={device === option.key}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-label-sm transition-colors duration-200 ${
                  device === option.key
                    ? 'bg-light-surface-container-lowest text-light-on-surface shadow-soft'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  {option.icon}
                </span>
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] sm:inline-flex ${
                saveState === 'saved' ? 'text-success' : 'text-light-on-surface-variant'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              {saveState === 'saving'
                ? 'Saving…'
                : saveState === 'saved'
                  ? 'Draft saved'
                  : 'All changes saved'}
            </span>
            <button
              type="button"
              onClick={saveDraft}
              className="btn-secondary btn-sm"
              disabled={saveState === 'saving'}
            >
              Save draft
            </button>
            <button
              type="button"
              onClick={publish}
              disabled={publishState !== 'idle'}
              className="btn-primary btn-sm disabled:opacity-70"
            >
              {publishState === 'publishing'
                ? 'Publishing…'
                : publishState === 'published'
                  ? 'Published'
                  : 'Publish theme'}
            </button>
          </div>
        </div>
      </header>

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        {/* Inspector ---------------------------------------------------- */}
        <aside className="border-b border-light-outline-variant bg-light-surface-container-low lg:col-span-4 lg:border-b-0 lg:border-r xl:col-span-3">
          <div className="flex items-center justify-between gap-2 px-5 pb-2 pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-light-on-surface-variant">
              Inspector
            </p>
            <span className="numeral">{activeCount} sections live</span>
          </div>

          <div className="mx-4 mb-3 flex items-center gap-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2">
            <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
              home
            </span>
            <span className="font-label text-label-md text-light-on-surface">Home</span>
            <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-success">
              Published
            </span>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant/70 border-t border-light-outline-variant/70">
            {/* Theme */}
            <details className="group/panel" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-5 py-3.5 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2.5">
                  <span className="font-mono text-[10px] text-light-on-surface-variant">01</span>
                  <span className="font-label text-label-md text-light-on-surface">Theme &amp; colour</span>
                </span>
                <Chevron />
              </summary>
              <div className="flex flex-col gap-3 px-5 pb-5">
                {themes.map((entry) => {
                  const active = entry.key === theme
                  return (
                    <button
                      key={entry.key}
                      type="button"
                      onClick={() => setTheme(entry.key)}
                      aria-pressed={active}
                      className={`flex items-center gap-3 rounded-DEFAULT border p-2.5 text-left transition-[border-color,background-color,box-shadow] duration-200 ${
                        active
                          ? 'border-light-primary bg-light-surface-container-lowest shadow-soft'
                          : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline'
                      }`}
                    >
                      <span className="flex gap-1">
                        <span className={`h-7 w-2.5 rounded-sm ${entry.swatch}`} />
                        <span className="h-7 w-2.5 rounded-sm bg-light-surface-container" />
                        <span className="h-7 w-2.5 rounded-sm bg-light-outline-variant" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-label text-label-md text-light-on-surface">
                          {entry.label}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-light-on-surface-variant">
                          {entry.key === 'terracotta' ? '#903F00' : '#1E293B'}
                        </span>
                      </span>
                      {active ? (
                        <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
                          check_circle
                        </span>
                      ) : null}
                    </button>
                  )
                })}
              </div>
            </details>

            {/* Typography */}
            <details className="group/panel" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-5 py-3.5 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2.5">
                  <span className="font-mono text-[10px] text-light-on-surface-variant">02</span>
                  <span className="font-label text-label-md text-light-on-surface">Typography</span>
                </span>
                <Chevron />
              </summary>
              <div className="flex flex-col gap-3 px-5 pb-5">
                <div className="rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest p-3">
                  <p
                    style={headingStyle}
                    className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-light-on-surface"
                  >
                    Autumn gear
                  </p>
                  <p style={bodyStyle} className="mt-1 font-body text-body-sm text-light-on-surface-variant">
                    The quick brown fox jumps over the lazy dog.
                  </p>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-light-on-surface-variant">
                    Display
                  </span>
                  <select
                    value={headingFont}
                    onChange={(event) => setHeadingFont(event.target.value)}
                    className="select-field w-full rounded-DEFAULT"
                  >
                    {headingFonts.map((font) => (
                      <option key={font} value={font}>
                        {font}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-light-on-surface-variant">
                    Body
                  </span>
                  <select
                    value={bodyFont}
                    onChange={(event) => setBodyFont(event.target.value)}
                    className="select-field w-full rounded-DEFAULT"
                  >
                    {bodyFonts.map((font) => (
                      <option key={font} value={font}>
                        {font}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </details>

            {/* Brand assets */}
            <details className="group/panel" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-5 py-3.5 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2.5">
                  <span className="font-mono text-[10px] text-light-on-surface-variant">03</span>
                  <span className="font-label text-label-md text-light-on-surface">Brand &amp; hero</span>
                </span>
                <Chevron />
              </summary>
              <div className="flex flex-col gap-2.5 px-5 pb-5">
                <div className="flex items-center gap-3 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest p-2.5">
                  <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${activeTheme.accent}`}>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      storefront
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-label text-label-md text-light-on-surface">Brand mark</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-light-on-surface-variant">
                      SVG · 120×120
                    </p>
                  </div>
                  <button type="button" className="quiet-action">
                    Replace
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest p-2.5">
                  <img
                    src={heroImage}
                    alt="Current hero banner"
                    className="h-10 w-12 rounded-sm border border-light-outline-variant object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-label text-label-md text-light-on-surface">Hero image</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-light-on-surface-variant">
                      16:9 · 1920×1080
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="quiet-action"
                  >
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
              </div>
            </details>

            {/* Sections */}
            <details className="group/panel" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-5 py-3.5 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2.5">
                  <span className="font-mono text-[10px] text-light-on-surface-variant">04</span>
                  <span className="font-label text-label-md text-light-on-surface">Homepage sections</span>
                </span>
                <Chevron />
              </summary>
              <div className="flex flex-col gap-1 px-5 pb-5">
                {(
                  [
                    { key: 'hero' as const, label: 'Lookbook hero', hint: 'Headline + CTA' },
                    { key: 'categories' as const, label: 'Department mosaic', hint: '3 tiles' },
                    { key: 'products' as const, label: 'Featured products', hint: 'Lead + grid' },
                  ] as const
                ).map((section) => (
                  <div
                    key={section.key}
                    className={`flex items-center gap-2.5 rounded-DEFAULT px-2 py-2 transition-colors ${
                      selected === section.key ? 'bg-light-surface-container-high/60' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelected(section.key)}
                      className="flex min-w-0 flex-1 items-center gap-2 text-left"
                    >
                      <span className="material-symbols-outlined text-[16px] text-light-on-surface-variant" aria-hidden="true">
                        drag_indicator
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-label text-label-md text-light-on-surface">
                          {section.label}
                        </span>
                        <span className="block font-body text-body-sm text-light-on-surface-variant">
                          {section.hint}
                        </span>
                      </span>
                    </button>
                    <Toggle
                      checked={sections[section.key]}
                      onChange={(next) =>
                        setSections((current) => ({ ...current, [section.key]: next }))
                      }
                      label={`${section.label} visibility`}
                    />
                  </div>
                ))}
              </div>
            </details>

            {/* Layout */}
            <details className="group/panel" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-5 py-3.5 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2.5">
                  <span className="font-mono text-[10px] text-light-on-surface-variant">05</span>
                  <span className="font-label text-label-md text-light-on-surface">Grid layout</span>
                </span>
                <Chevron />
              </summary>
              <div className="grid grid-cols-2 gap-2 px-5 pb-5">
                {[
                  { key: '3' as const, label: '3-up grid' },
                  { key: '2' as const, label: '2-up editorial' },
                ].map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setLayout(option.key)}
                    aria-pressed={layout === option.key}
                    className={`flex flex-col gap-2 rounded-DEFAULT border p-2.5 text-left transition-[border-color,background-color] duration-200 ${
                      layout === option.key
                        ? 'border-light-primary bg-light-surface-container-lowest'
                        : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline'
                    }`}
                  >
                    <span className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: option.key === '3' ? 3 : 2 }).map((_, index) => (
                        <span
                          key={index}
                          className={`h-6 flex-1 rounded-sm ${
                            layout === option.key ? 'bg-light-primary/70' : 'bg-light-surface-container-high'
                          }`}
                        />
                      ))}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface">{option.label}</span>
                  </button>
                ))}
              </div>
            </details>
          </div>
        </aside>

        {/* Stage -------------------------------------------------------- */}
        <main className="flex min-w-0 flex-col bg-light-inverse-surface lg:col-span-8 xl:col-span-9">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 md:px-6">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              Live preview
              <span className="hidden text-white/30 sm:inline">|</span>
              <span className="hidden sm:inline">
                {device === 'desktop' ? '1440 × 900' : '390 × 844'} · {activeCount} sections
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {['zoom_out', 'zoom_in'].map((icon) => (
                <span
                  key={icon}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-DEFAULT border border-white/15 text-white/60"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[15px]">{icon}</span>
                </span>
              ))}
              <span className="ml-1 font-mono text-[10px] tabular-nums text-white/55">82%</span>
            </div>
          </div>

          <div
            className="flex flex-1 justify-center overflow-auto p-4 md:p-8"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          >
            <div
              className={`h-fit w-full overflow-hidden rounded-lg border border-white/15 bg-light-surface shadow-float transition-[max-width] duration-500 ease-surface-enter ${
                device === 'mobile' ? 'max-w-[390px]' : 'max-w-[980px]'
              }`}
            >
              {/* Browser chrome */}
              <div className="flex items-center gap-3 border-b border-light-outline-variant bg-light-surface-container-low px-3 py-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-light-outline-variant" />
                  <span className="h-2 w-2 rounded-full bg-light-outline-variant" />
                  <span className="h-2 w-2 rounded-full bg-light-outline-variant" />
                </div>
                <div className="flex flex-1 items-center gap-1.5 rounded-DEFAULT bg-light-surface-container-lowest px-2.5 py-1">
                  <span className="material-symbols-outlined text-[12px] text-success" aria-hidden="true">
                    lock
                  </span>
                  <span className="truncate font-mono text-[10px] text-light-on-surface-variant">
                    shop.commercestudio.io
                  </span>
                </div>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-light-on-surface-variant sm:inline">
                  Preview
                </span>
              </div>

              {/* Rendered storefront */}
              <div
                style={bodyStyle}
                className="max-h-[720px] overflow-y-auto bg-light-surface scrollbar-none"
                onClick={() => setSelected(null)}
              >
                <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant px-4 py-3 md:px-6">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${activeTheme.accent}`}>
                      <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                        storefront
                      </span>
                    </span>
                    <span style={headingStyle} className="text-[13px] font-semibold text-light-on-surface">
                      Commerce Studio
                    </span>
                  </div>
                  <div className="hidden items-center gap-4 sm:flex">
                    {['Fashion', 'Sports', 'Electronics'].map((item, index) => (
                      <span
                        key={item}
                        className={`text-[11px] font-semibold ${
                          index === 0 ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2.5 text-light-on-surface">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      search
                    </span>
                    <span className="relative material-symbols-outlined text-[15px]" aria-hidden="true">
                      shopping_bag
                      <span className="absolute -right-1.5 -top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-light-primary font-mono text-[7px] text-white">
                        3
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-5 p-4 md:p-5">
                  {sections.hero ? (
                    <div
                      onClick={(event) => {
                        event.stopPropagation()
                        setSelected('hero')
                      }}
                      className={`relative cursor-pointer overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low transition-shadow ${sectionRing('hero')}`}
                    >
                      {sectionChip('hero', 'Hero')}
                      <div className="grid grid-cols-1 md:grid-cols-12">
                        <div
                          className={`flex flex-col justify-center gap-3 px-5 py-7 md:col-span-6 ${
                            device === 'mobile' ? 'order-2' : ''
                          }`}
                        >
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-light-primary">
                            Autumn 2026
                          </span>
                          <h3
                            style={headingStyle}
                            className="text-[30px] font-semibold leading-[0.98] tracking-[-0.03em] text-light-on-surface"
                          >
                            Autumn gear,
                            <br />
                            built for
                            <br />
                            <span className="text-light-primary">motion.</span>
                          </h3>
                          <p className="max-w-[240px] text-[11px] leading-relaxed text-light-on-surface-variant">
                            Tailored outerwear, training gear and studio audio in one edit.
                          </p>
                          <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-semibold ${activeTheme.accent}`}>
                            Shop the edit
                            <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                              arrow_forward
                            </span>
                          </span>
                        </div>
                        <div className={`relative min-h-[190px] md:col-span-6 ${device === 'mobile' ? 'order-1' : ''}`}>
                          <img
                            src={heroImage}
                            alt="Storefront hero preview"
                            className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
                          />
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {sections.categories ? (
                    <div
                      onClick={(event) => {
                        event.stopPropagation()
                        setSelected('categories')
                      }}
                      className={`relative cursor-pointer rounded-lg transition-shadow ${sectionRing('categories')}`}
                    >
                      {sectionChip('categories', 'Departments')}
                      <div className={`grid grid-cols-2 gap-2.5 ${device === 'mobile' ? '' : 'md:grid-cols-3'}`}>
                        {categories.map((category, index) => (
                          <div
                            key={category.key}
                            className={`relative overflow-hidden rounded-DEFAULT ${
                              index === 0 && device === 'desktop' ? 'col-span-2 md:col-span-1' : ''
                            }`}
                          >
                            <img
                              src={category.image}
                              alt={category.label}
                              className={`w-full object-cover ${device === 'mobile' ? 'h-24' : 'h-28 md:h-40'}`}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-2.5">
                              <p className="text-[10px] font-semibold text-white">{category.label}</p>
                              <p className="text-[9px] text-white/70">
                                {category.key === 'fashion'
                                  ? 'Outerwear & knitwear'
                                  : category.key === 'sports'
                                    ? 'Running & strength'
                                    : 'Audio & peripherals'}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {sections.products ? (
                    <div
                      onClick={(event) => {
                        event.stopPropagation()
                        setSelected('products')
                      }}
                      className={`relative cursor-pointer rounded-lg transition-shadow ${sectionRing('products')}`}
                    >
                      {sectionChip('products', 'Featured products')}
                      <div className="mb-2.5 flex items-baseline justify-between">
                        <h4 style={headingStyle} className="text-[15px] font-semibold text-light-on-surface">
                          Released this month
                        </h4>
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-light-on-surface-variant">
                          View all
                        </span>
                      </div>
                      <div
                        className={`grid gap-3 ${
                          layout === '3'
                            ? 'grid-cols-2 sm:grid-cols-3'
                            : 'grid-cols-1 sm:grid-cols-2'
                        }`}
                      >
                        {products.slice(0, layout === '3' ? 3 : 2).map((product) => (
                          <div key={product.id} className="group/p">
                            <div className="overflow-hidden rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover/p:scale-[1.04]"
                              />
                            </div>
                            <div className="flex items-baseline justify-between gap-2 pt-1.5">
                              <span className="truncate text-[10px] font-semibold text-light-on-surface">
                                {product.name}
                              </span>
                              <span className="font-mono text-[9px] tabular-nums text-light-on-surface-variant">
                                {formatPrice(product.price)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {!sections.hero && !sections.categories && !sections.products ? (
                    <p className="py-12 text-center font-body text-body-md text-light-on-surface-variant">
                      Every section is hidden. Toggle one on to see the preview.
                    </p>
                  ) : null}

                  <div className="flex items-center justify-between border-t border-light-outline-variant pt-3">
                    <span className="text-[10px] font-semibold text-light-on-surface">
                      Commerce Studio
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-light-on-surface-variant">
                      © 2026 · ₹
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
