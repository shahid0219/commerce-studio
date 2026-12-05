import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductCard } from '../../components/ProductCard'
import { Reveal } from '../../components/Reveal'
import { StorefrontShell } from '../../components/StorefrontShell'
import { categories, products, type ProductCategory } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'
import { asset } from '../../lib/asset'

type Filter = 'all' | ProductCategory

const filters: { key: Filter; label: string; short: string }[] = [
  { key: 'all', label: 'All Products', short: 'All' },
  { key: 'fashion', label: 'Fashion & Clothing', short: 'Fashion' },
  { key: 'sports', label: 'Sports & Fitness', short: 'Sports' },
  { key: 'electronics', label: 'Electronics & Gadgets', short: 'Electronics' },
]

const serviceRail = [
  { index: '01', title: 'Free express shipping', note: 'On every order over ₹15,000' },
  { index: '02', title: 'Same-day dispatch', note: 'Ordered before 2:00 PM' },
  { index: '03', title: '30-day returns', note: 'Complimentary size exchanges' },
  { index: '04', title: 'One warehouse', note: 'Fashion, training & audio' },
]

const departmentNotes: Record<ProductCategory, { index: string; title: string; note: string }> = {
  fashion: { index: '01', title: 'Tailoring', note: 'Outerwear & knitwear' },
  sports: { index: '02', title: 'Training', note: 'Running & strength' },
  electronics: { index: '03', title: 'Studio', note: 'Audio & peripherals' },
}

const kitItems = [
  { label: 'Tempo Carbon Runner', price: 3999 },
  { label: 'Studio ANC Headphones', price: 6999 },
  { label: 'Weekend Leather Tote', price: 5999 },
]

const kitTotal = kitItems.reduce((total, item) => total + item.price, 0)

export default function StorefrontHome() {
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(() => {
    const list = filter === 'all' ? products : products.filter((p) => p.categoryKey === filter)
    return list.slice(0, 4)
  }, [filter])

  const lead = visible[0]
  const rest = visible.slice(1)
  const heroProduct = products[0]

  return (
    <StorefrontShell variant="categories">
      {/* Hero ------------------------------------------------------------ */}
      <section className="mx-auto max-w-7xl px-page-margin pt-6 lg:pt-8">
        <div className="relative overflow-hidden rounded-2xl border border-light-outline-variant bg-gradient-to-br from-light-surface-container-low to-light-surface">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative z-10 flex flex-col justify-between gap-9 px-6 py-10 sm:px-9 lg:col-span-6 lg:py-12 lg:pl-12 lg:pr-10 xl:col-span-5">
              <div className="flex items-center gap-4">
                <span className="eyebrow">Autumn / Winter 2026</span>
                <span className="h-px flex-1 bg-light-outline-variant" aria-hidden="true" />
                <span className="font-mono text-mono-sm uppercase tracking-[0.16em] text-terracotta">
                  Issue 03
                </span>
              </div>

              <div className="flex flex-col gap-5">
                <h1 className="font-display text-[clamp(2.5rem,3.6vw,3.4rem)] leading-[1.04] tracking-[-0.03em] text-light-on-surface">
                  Autumn gear,
                  <br />
                  built for
                  <br />
                  <span className="text-terracotta">motion.</span>
                </h1>
                <p className="max-w-[26rem] font-body text-body-md leading-relaxed text-light-on-surface-variant">
                  Tailored merino outerwear, precision training equipment and studio-grade wireless
                  audio — three departments, one considered edit.
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <Link to="/search" className="btn-primary group/cta btn-md">
                    <span>Shop the edit</span>
                    <span
                      className="material-symbols-outlined text-[16px] transition-transform duration-300 ease-surface-enter group-hover/cta:translate-x-1"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </Link>
                  <Link to={`/product/${heroProduct.id}`} className="quiet-action">
                    The overshirt
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      arrow_outward
                    </span>
                  </Link>
                </div>
              </div>

              <div className="hidden items-end justify-between gap-6 border-t pt-5 hairline sm:flex">
                {[
                  { value: '03', label: 'Departments' },
                  { value: '48h', label: 'Dispatch' },
                  { value: '1,240', label: 'Members' },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span className="font-mono text-headline-sm tabular-nums text-light-on-surface">
                      {stat.value}
                    </span>
                    <span className="meta-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[320px] sm:min-h-[400px] lg:col-span-6 lg:min-h-[552px] xl:col-span-7">
              <img
                src={asset('/assets/generated/hero-lookbook.jpg')}
                alt="Curated autumn essentials: a terracotta wool coat, brushed bronze headphones, an ivory knit and a performance runner"
                className="absolute inset-0 h-full w-full object-cover object-[64%_center]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-light-surface-container-low/70 via-transparent to-transparent lg:from-light-surface-container-low/40"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/25 to-transparent"
              />

              <Link
                to={`/product/${heroProduct.id}`}
                className="group/chip absolute bottom-5 left-5 right-5 flex items-center gap-3.5 rounded-xl border border-white/50 bg-light-surface/92 p-3 pr-4 shadow-card backdrop-blur-md transition-[transform,background-color] duration-300 ease-surface-enter hover:-translate-y-1 hover:bg-light-surface sm:right-auto sm:w-[318px]"
              >
                <img
                  src={heroProduct.image}
                  alt=""
                  className="h-14 w-14 shrink-0 rounded-lg border border-light-outline-variant/60 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="meta-label text-light-primary">Featured piece</p>
                  <p className="mt-0.5 line-clamp-1 font-headline text-headline-xs text-light-on-surface">
                    {heroProduct.name}
                  </p>
                  <p className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                    {formatPrice(heroProduct.price)}
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-[background-color,color,transform] duration-300 ease-surface-enter group-hover/chip:translate-x-0.5 group-hover/chip:bg-light-primary group-hover/chip:text-light-on-primary">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-5 hairline md:grid-cols-4">
          {serviceRail.map((item) => (
            <div key={item.index} className="flex items-start gap-2.5">
              <span className="numeral mt-0.5">{item.index}</span>
              <div className="min-w-0">
                <p className="font-label text-label-md text-light-on-surface">{item.title}</p>
                <p className="font-body text-body-sm leading-relaxed text-light-on-surface-variant">
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Departments ---------------------------------------------------- */}
      <section id="categories" className="mx-auto max-w-7xl px-page-margin pt-16 lg:pt-20">
        <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Departments</p>
            <h2 className="mt-2 max-w-xl font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight tracking-[-0.03em] text-light-on-surface">
              Three rooms, one warehouse
            </h2>
          </div>
          <Link to="/search" className="quiet-action">
            Browse all products
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 lg:h-[560px] lg:grid-cols-12 lg:grid-rows-2">
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <Link
              to={`/search?category=${categories[0].key}`}
              className="group relative block h-full overflow-hidden rounded-2xl border border-light-outline-variant"
            >
              <img
                src={categories[0].image}
                alt={categories[0].label}
                className="h-[320px] w-full object-cover transition-transform duration-700 ease-surface-enter group-hover:scale-[1.03] sm:h-[420px] lg:h-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 lg:p-8">
                <div>
                  <p className="font-mono text-mono-sm uppercase tracking-[0.18em] text-white/65">
                    {departmentNotes[categories[0].key].index} —{' '}
                    {departmentNotes[categories[0].key].title}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.05] tracking-[-0.03em] text-white">
                    {categories[0].label}
                  </h3>
                  <p className="mt-2 font-body text-body-sm text-white/70">
                    {departmentNotes[categories[0].key].note}
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-[background-color,color,transform] duration-300 ease-surface-enter group-hover:translate-x-1 group-hover:bg-white group-hover:text-ink">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>

          {categories.slice(1).map((category, index) => {
            const meta = departmentNotes[category.key]
            return (
              <Reveal
                key={category.key}
                delay={(index + 1) * 90}
                className="lg:col-span-5 lg:row-span-1"
              >
                <Link
                  to={`/search?category=${category.key}`}
                  className="group relative flex h-full flex-col justify-end overflow-hidden rounded-2xl border border-light-outline-variant"
                >
                  <img
                    src={category.image}
                    alt={category.label}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-surface-enter group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent"
                  />
                  <div className="relative flex items-end justify-between gap-4 p-5 lg:p-6">
                    <div>
                      <p className="font-mono text-mono-sm uppercase tracking-[0.18em] text-white/65">
                        {meta.index} — {meta.title}
                      </p>
                      <h3 className="mt-1.5 font-display text-[clamp(1.4rem,1.8vw,1.75rem)] leading-none tracking-[-0.02em] text-white">
                        {category.label}
                      </h3>
                      <p className="mt-1.5 font-body text-body-sm text-white/70">{meta.note}</p>
                    </div>
                    <span
                      className="material-symbols-outlined shrink-0 text-[20px] text-white transition-transform duration-300 ease-surface-enter group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Featured ------------------------------------------------------- */}
      <section id="featured" className="mx-auto max-w-7xl px-page-margin pt-16 lg:pt-20">
        <Reveal className="mb-5 flex flex-col justify-between gap-4 border-b pb-4 hairline lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">The edit</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight tracking-[-0.03em] text-light-on-surface">
              Released this month
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Filter featured products"
              className="flex items-center gap-0.5 rounded-full border border-light-outline-variant bg-light-surface-container-low p-0.5"
            >
              {filters.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.key}
                  onClick={() => setFilter(item.key)}
                  className={`rounded-full px-3 py-1.5 font-label text-label-sm transition-colors duration-200 ${
                    filter === item.key
                      ? 'bg-light-surface-container-lowest text-light-on-surface shadow-soft'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {item.short}
                </button>
              ))}
            </div>
            <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
              {String(visible.length).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
            </span>
          </div>
        </Reveal>

        {lead ? (
          <Reveal>
            <ProductCard product={lead} layout="lead" />
          </Reveal>
        ) : null}

        {rest.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((product, index) => (
              <Reveal key={product.id} delay={index * 80} className="h-full">
                <ProductCard product={product} layout="default" />
              </Reveal>
            ))}
          </div>
        ) : null}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5 hairline">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Every piece ships from our single warehouse.
          </p>
          <Link to="/search" className="quiet-action">
            All {products.length} products
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>

      {/* Kit promotion -------------------------------------------------- */}
      <section id="collections" className="mx-auto max-w-7xl px-page-margin pt-16 lg:pt-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-ink text-on-ink">
            <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
              <div className="flex flex-col gap-5 lg:col-span-6">
                <p className="inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-[0.16em] text-light-inverse-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-light-inverse-primary" aria-hidden="true" />
                  Bundle &amp; save
                </p>
                <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.1] tracking-[-0.03em] text-white">
                  The weekend training
                  <br />
                  &amp; travel kit
                </h2>
                <p className="max-w-md font-body text-body-sm leading-relaxed text-white/65">
                  The Tempo runner, Studio ANC headphones and a weekender tote — packed for a
                  Friday-to-Sunday away. The discount applies automatically at checkout.
                </p>

                <ul className="flex max-w-md flex-col divide-y divide-white/10 border-y border-white/10">
                  {kitItems.map((item) => (
                    <li key={item.label} className="flex items-center justify-between gap-3 py-2">
                      <span className="font-body text-body-sm text-white/85">{item.label}</span>
                      <span className="font-mono text-mono-sm tabular-nums text-white/55">
                        {formatPrice(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-headline-md tabular-nums text-white">
                      {formatPrice(Math.round(kitTotal * 0.85))}
                    </span>
                    <span className="font-mono text-mono-sm tabular-nums text-white/40 line-through">
                      {formatPrice(kitTotal)}
                    </span>
                  </div>
                  <Link to="/search" className="btn-primary btn-md">
                    Explore the kit
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      arrow_outward
                    </span>
                  </Link>
                </div>
              </div>

              <div className="relative h-[300px] lg:col-span-6 lg:h-[400px]">
                <div className="absolute left-0 top-0 h-[76%] w-[60%] overflow-hidden rounded-xl border border-white/15">
                  <img
                    src={asset('/assets/generated/product-runner.jpg')}
                    alt="Tempo Carbon Runner"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 h-[70%] w-[54%] overflow-hidden rounded-xl border border-white/15 shadow-float">
                  <img
                    src={asset('/assets/stitch-image-1.jpg')}
                    alt="Studio ANC Headphones"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="absolute bottom-1 left-1 font-mono text-mono-sm uppercase tracking-[0.2em] text-white/35">
                  Kit no. 04
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </StorefrontShell>
  )
}
