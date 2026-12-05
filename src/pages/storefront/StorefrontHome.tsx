import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductCard } from '../../components/ProductCard'
import { Reveal } from '../../components/Reveal'
import { StorefrontShell } from '../../components/StorefrontShell'
import { categories, products, type ProductCategory } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'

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

export default function StorefrontHome() {
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(() => {
    const list = filter === 'all' ? products : products.filter((p) => p.categoryKey === filter)
    return list.slice(0, 5)
  }, [filter])

  const lead = visible[0]
  const rest = visible.slice(1, 4)
  const heroProduct = products[0]

  return (
    <StorefrontShell variant="categories">
      {/* Hero ------------------------------------------------------------ */}
      <section className="mx-auto max-w-7xl px-page-margin pt-gutter-lg lg:pt-16">
        <div className="relative overflow-hidden rounded-2xl border border-light-outline-variant bg-gradient-to-br from-light-surface-container-low to-light-surface">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative z-10 flex flex-col justify-between gap-8 px-6 py-10 sm:px-10 lg:col-span-5 lg:px-12 lg:py-14">
              <div className="flex items-center gap-4">
                <span className="eyebrow">Autumn / Winter 2026</span>
                <span className="h-px flex-1 bg-light-outline-variant" aria-hidden="true" />
                <span className="font-mono text-mono-sm uppercase tracking-[0.16em] text-terracotta">
                  Vol. 03
                </span>
              </div>

              <div className="flex flex-col gap-5">
                <h1 className="font-display text-[clamp(2.8rem,5vw,3.8rem)] leading-[1.1] tracking-[-0.02em] text-light-on-surface">
                  Autumn gear,
                  <br />
                  built for
                  <br />
                  <span className="text-terracotta">motion.</span>
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant max-w-xl leading-relaxed">
                Tailored merino outerwear, precision training equipment and studio-grade wireless audio — three departments, one considered edit.
              </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link to="/search" className="btn-primary group/cta rounded-full px-8 py-3 text-lg font-medium transition-colors duration-200 hover:bg-terracotta/90">
                    <span>Shop the edit</span>
                    <span className="material-symbols-outlined text-[18px] transition-transform duration-300 ease-surface-enter group-hover/cta:translate-x-1" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                  <Link to="/product/merino-overshirt" className="quiet-action">
                    The overshirt
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      arrow_outward
                    </span>
                  </Link>
                </div>
              </div>

              <div className="hidden items-end justify-between gap-4 border-t pt-5 hairline sm:flex">
                {[
                  { value: '304', label: 'Active SKUs' },
                  { value: '3', label: 'Departments' },
                  { value: '48h', label: 'Dispatch' },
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

            <div className="relative min-h-[340px] lg:col-span-7 lg:min-h-[560px]">
              <img
                src="/assets/generated/hero-lookbook.jpg"
                alt="Curated autumn essentials: a terracotta wool coat, brushed bronze headphones, an ivory knit and a performance runner"
                className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-light-surface/30 via-transparent to-transparent"
              />

              <Link
                to={`/product/${heroProduct.id}`}
                className="group/chip absolute bottom-6 left-6 right-6 flex items-center gap-4 rounded-xl border border-light-outline-variant/60 bg-light-surface/90 p-3.5 backdrop-blur-md transition-[transform,background-color] duration-300 ease-surface-enter hover:-translate-y-1 hover:bg-light-surface sm:right-auto sm:w-[340px]"
              >
                <img
                  src={heroProduct.image}
                  alt=""
                  className="h-16 w-14 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="meta-label text-light-primary">Featured piece</p>
                  <p className="truncate font-headline text-headline-sm text-light-on-surface">
                    {heroProduct.name}
                  </p>
                  <p className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                    {formatPrice(heroProduct.price)}
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-[18px] text-light-on-surface-variant transition-transform duration-300 ease-surface-enter group-hover/chip:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-6 hairline md:grid-cols-4">
          {serviceRail.map((item) => (
            <div key={item.index} className="flex items-start gap-3">
              <span className="numeral pt-0.5">{item.index}</span>
              <div>
                <p className="font-label text-label-md text-light-on-surface">{item.title}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Departments ---------------------------------------------------- */}
      <section id="categories" className="mx-auto max-w-7xl px-page-margin pt-section">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Departments</p>
            <h2 className="mt-3 max-w-xl font-display text-[clamp(2rem,3vw,2.8rem)] leading-none tracking-[-0.03em] text-light-on-surface">
              Three rooms, one warehouse
            </h2>
          </div>
          <Link to="/search" className="quiet-action">
            Browse all products
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-7">
            <Link
              to={`/search?category=${categories[0].key}`}
              className="group relative block h-full overflow-hidden rounded-2xl border border-light-outline-variant"
            >
              <div className="frame h-full">
                <img
                  src={categories[0].image}
                  alt={categories[0].label}
                  className="h-[340px] w-full object-cover sm:h-[460px] lg:h-[580px]"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 lg:p-8">
                <div>
                  <p className="font-mono text-mono-sm uppercase tracking-[0.18em] text-white/70">
                    01 — Tailoring
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(2.5rem,4vw,3.5rem)] leading-none tracking-[-0.03em] text-white">
                    {categories[0].label}
                  </h3>
                  <p className="mt-2 font-body text-body-sm text-white/75">Tailoring & outerwear</p>
                </div>
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-[background-color,color,transform] duration-300 ease-surface-enter group-hover:translate-x-1 group-hover:bg-white group-hover:text-ink">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:gap-6">
            {categories.slice(1).map((category, index) => (
              <Reveal key={category.key} delay={index * 100} className="flex-1">
                <Link
                  to={`/search?category=${category.key}`}
                  className="group relative block h-full overflow-hidden rounded-2xl border border-light-outline-variant"
                >
                  <div className="frame h-full">
                    <img
                      src={category.image}
                      alt={category.label}
                      loading="lazy"
                      className="h-[240px] w-full object-cover transition-transform duration-700 lg:h-[calc((580px-1.5rem)/2)]"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <div>
                      <p className="font-mono text-mono-sm uppercase tracking-[0.18em] text-white/70">
                        0{index + 2}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl leading-none tracking-[-0.02em] text-white">
                        {category.label}
                      </h3>
                                             <p className="mt-1 font-body text-body-sm text-white/75">{category.label}</p>
                    </div>
                    <span className="material-symbols-outlined text-[20px] text-white transition-transform duration-300 ease-surface-enter group-hover:translate-x-1" aria-hidden="true">
                      arrow_forward
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured ------------------------------------------------------- */}
      <section id="featured" className="mx-auto max-w-7xl px-page-margin pt-section">
        <Reveal className="mb-8 flex flex-col justify-between gap-5 border-b pb-5 hairline lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">The edit</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3vw,2.8rem)] leading-none tracking-[-0.03em] text-light-on-surface">
              Released this month
            </h2>
          </div>

          <div role="tablist" aria-label="Filter featured products" className="flex flex-wrap items-center gap-1">
            {filters.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={filter === item.key}
                onClick={() => setFilter(item.key)}
                className={`relative rounded-full px-4 py-2 font-label text-label-md transition-colors duration-200 ${
                  filter === item.key
                    ? 'bg-light-surface-container text-light-on-surface'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {item.short}
              </button>
            ))}
            <span className="ml-3 hidden font-mono text-mono-sm tabular-nums text-light-on-surface-variant sm:block">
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
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((product, index) => (
              <Reveal key={product.id} delay={index * 80} className="h-full">
                <ProductCard product={product} layout="default" />
              </Reveal>
            ))}
          </div>
        ) : null}

        <div className="mt-10 flex items-center justify-between gap-4 border-t pt-5 hairline">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Every piece ships from our single warehouse.
          </p>
          <Link to="/search" className="quiet-action">
            All {products.length} products
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>

      {/* Kit promotion -------------------------------------------------- */}
      <section id="collections" className="mx-auto max-w-7xl px-page-margin pb-section pt-section">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-ink text-on-ink">
            <div className="grid grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-6 lg:p-12">
              <div className="flex flex-col gap-6 lg:col-span-6">
                <p className="font-label text-label-sm uppercase tracking-[0.2em] text-light-primary">
                  Bundle &amp; save — 15%
                </p>
                <h2 className="font-display text-[clamp(2rem,3vw,2.8rem)] leading-none tracking-[-0.03em] text-light-on-surface">
                  The weekend training
                  <br />
                  &amp; travel kit
                </h2>
                <p className="max-w-md font-body text-body-md text-light-on-surface-variant">
                  The Tempo runner, Studio ANC headphones and a weekender tote — packed for a
                  Friday-to-Sunday away. Discount applies automatically at checkout.
                </p>

                <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
                  {[
                    { label: 'Tempo Carbon Runner', price: 3999 },
                    { label: 'Studio ANC Headphones', price: 6999 },
                    { label: 'Weekend Leather Tote', price: 5999 },
                  ].map((item) => (
                    <li key={item.label} className="flex items-center justify-between gap-4 py-2.5">
                      <span className="font-body text-body-md text-white/85">{item.label}</span>
                      <span className="font-mono text-mono-sm tabular-nums text-white/60">
                        {formatPrice(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-headline-md tabular-nums text-white">
                      {formatPrice((3999 + 6999 + 5999) * 0.85)}
                    </span>
                    <span className="font-mono text-mono-sm tabular-nums text-white/45 line-through">
                      {formatPrice(3999 + 6999 + 5999)}
                    </span>
                  </div>
                  <Link
                    to="/search"
                    className="btn btn-lg bg-light-primary text-ink hover:bg-light-primary/90"
                  >
                    Explore the kit
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_outward
                    </span>
                  </Link>
                </div>
              </div>

              <div className="relative h-[320px] lg:col-span-6 lg:h-[420px]">
                <div className="absolute left-0 top-0 h-[72%] w-[62%] overflow-hidden rounded-xl border border-white/15">
                  <img
                    src="/assets/generated/product-runner.jpg"
                    alt="Tempo Carbon Runner"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 h-[68%] w-[56%] overflow-hidden rounded-xl border border-white/15 shadow-float">
                  <img
                    src="/assets/stitch-image-1.jpg"
                    alt="Studio ANC Headphones"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="absolute bottom-4 left-1 font-mono text-mono-sm uppercase tracking-[0.2em] text-white/40">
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