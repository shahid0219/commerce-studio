import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductCard } from '../../components/ProductCard'
import { Reveal } from '../../components/Reveal'
import { StorefrontShell } from '../../components/StorefrontShell'
import { categories, products, type ProductCategory } from '../../lib/catalog'

type Filter = 'all' | ProductCategory

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All Products' },
  { key: 'fashion', label: 'Fashion & Clothing' },
  { key: 'sports', label: 'Sports & Fitness' },
  { key: 'electronics', label: 'Electronics & Gadgets' },
]

export default function StorefrontHome() {
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(() => {
    const list = filter === 'all' ? products : products.filter((p) => p.categoryKey === filter)
    return filter === 'all' ? list.slice(0, 4) : list
  }, [filter])

  return (
    <StorefrontShell variant="categories">
      <section className="mx-auto max-w-7xl px-page-margin pt-gutter-lg">
        <div className="group relative overflow-hidden rounded-xl border border-light-outline-variant bg-ink shadow-card">
          <img
            src="/assets/generated/hero-lookbook.jpg"
            alt="Curated autumn essentials featuring a tailored terracotta wool coat, brushed bronze headphones, and performance sneakers"
            className="h-[440px] w-full object-cover transition-transform duration-[1400ms] ease-surface-enter group-hover:scale-[1.03] md:h-[560px]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-hero-veil" />
          <div className="absolute inset-0 flex items-end">
            <div className="flex max-w-2xl animate-fade-up flex-col gap-4 p-6 md:p-12">
              <span className="badge w-fit bg-light-primary-container/95 text-light-on-primary-container shadow-soft backdrop-blur">
                Seasonal Flagship Release
              </span>
              <h1 className="font-display text-display-lg-mobile text-on-ink md:text-display-lg">
                Autumn Gear, Built for Motion
              </h1>
              <p className="max-w-prose font-body text-body-lg text-on-ink/90">
                Tailored merino outerwear, precision training equipment, and studio-grade wireless
                audio—curated under one roof.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/search" className="btn-primary btn-lg group/cta">
                  <span>Shop Autumn Edit</span>
                  <span
                    className="material-symbols-outlined text-[18px] transition-transform duration-300 ease-surface-enter group-hover/cta:translate-x-1"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest/70 p-4 shadow-soft backdrop-blur sm:grid-cols-3">
          {[
            { icon: 'local_shipping', title: 'Free express shipping', note: 'On orders over $150' },
            { icon: 'bolt', title: 'Same-day dispatch', note: 'Order before 2:00 PM' },
            { icon: 'verified', title: 'Curated across 3 departments', note: 'Fashion, sports, electronics' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-surface-container-low text-light-primary">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <div>
                <p className="font-label text-label-md text-light-on-surface">{item.title}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-page-margin py-gutter-xl">
        <Reveal className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-label text-label-sm uppercase tracking-[0.12em] text-light-primary">
              Departments
            </p>
            <h2 className="mt-1 font-headline text-headline-lg text-light-on-surface">
              Shop by Category
            </h2>
          </div>
          <span className="font-body text-body-md text-light-on-surface-variant">
            3 curated departments
          </span>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal key={category.key} delay={index * 90}>
              <Link
                to={`/search?category=${category.key}`}
                className="group surface surface-hover flex h-full flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-container-low">
                  <img
                    src={category.image}
                    alt={category.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-surface-enter group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {category.label}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {category.note}
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-light-surface-container-low text-light-primary transition-[transform,background-color,color] duration-300 ease-surface-enter group-hover:translate-x-1 group-hover:bg-light-primary group-hover:text-light-on-primary">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-7xl px-page-margin pb-section">
        <Reveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="font-label text-label-sm uppercase tracking-[0.12em] text-light-primary">
              Latest drops
            </p>
            <h2 className="mt-1 font-headline text-headline-lg text-light-on-surface">
              Featured Products
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Handpicked releases across all three store categories.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter featured products"
            className="flex flex-wrap items-center gap-2"
          >
            {filters.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={filter === item.key}
                onClick={() => setFilter(item.key)}
                className={`chip ${filter === item.key ? 'chip-active' : 'chip-idle'}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product, index) => (
            <Reveal key={product.id} delay={index * 70} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-7xl px-page-margin pb-section">
        <Reveal>
          <div className="relative overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low p-8 shadow-soft md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-light-primary/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-light-tertiary/10 blur-3xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex max-w-xl flex-col gap-2">
                <span className="font-label text-label-sm uppercase tracking-[0.12em] text-light-primary">
                  Bundle &amp; Save
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface">
                  The Weekend Training &amp; Travel Kit
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Pair the Tempo Carbon Runner with Studio ANC Headphones and save 15% automatically
                  at checkout.
                </p>
              </div>
              <Link to="/search" className="btn-secondary btn-lg shrink-0">
                <span>Explore Collection</span>
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary"
                  aria-hidden="true"
                >
                  arrow_outward
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </StorefrontShell>
  )
}
