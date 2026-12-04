import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../../components/ProductCard'
import { StorefrontShell } from '../../components/StorefrontShell'
import { products, type ProductCategory } from '../../lib/catalog'

type CategoryFilter = 'all' | ProductCategory
type SortKey = 'featured' | 'price-asc' | 'price-desc'

const categoryOptions: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'All Categories' },
  { key: 'fashion', label: 'Fashion & Clothing' },
  { key: 'sports', label: 'Sports & Fitness' },
  { key: 'electronics', label: 'Electronics & Gadgets' },
]

const suggestions = ['Merino', 'Runner', 'ANC', 'Keyboard']

export default function ProductSearch() {
  const [params, setParams] = useSearchParams()
  const initialCategory = (params.get('category') as CategoryFilter | null) ?? 'all'

  const [query, setQuery] = useState(params.get('q') ?? '')
  const [category, setCategory] = useState<CategoryFilter>(initialCategory)
  const [maxPrice, setMaxPrice] = useState(400)
  const [sort, setSort] = useState<SortKey>('featured')
  const [inStockOnly, setInStockOnly] = useState(true)

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const filtered = products.filter((product) => {
      if (category !== 'all' && product.categoryKey !== category) return false
      if (product.price > maxPrice) return false
      if (!term) return true
      return `${product.name} ${product.description} ${product.category}`
        .toLowerCase()
        .includes(term)
    })
    if (sort === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price)
    return filtered
  }, [query, category, maxPrice, sort])

  function updateCategory(next: CategoryFilter) {
    setCategory(next)
    const nextParams = new URLSearchParams(params)
    if (next === 'all') nextParams.delete('category')
    else nextParams.set('category', next)
    if (query.trim()) nextParams.set('q', query.trim())
    else nextParams.delete('q')
    setParams(nextParams, { replace: true })
  }

  function resetAll() {
    setQuery('')
    setCategory('all')
    setMaxPrice(400)
    setSort('featured')
    setInStockOnly(true)
    setParams({}, { replace: true })
  }

  const activeFilters = [
    category !== 'all' ? categoryOptions.find((option) => option.key === category)?.label : null,
    maxPrice < 400 ? `Under $${maxPrice}` : null,
    query.trim() ? `“${query.trim()}”` : null,
  ].filter(Boolean) as string[]

  return (
    <StorefrontShell variant="sections">
      <section className="mx-auto max-w-7xl px-page-margin pt-gutter-xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="animate-fade-up">
            <p className="font-label text-label-sm uppercase tracking-[0.12em] text-light-primary">
              Catalog
            </p>
            <h1 className="mt-1 font-headline text-display-md-mobile text-light-on-surface md:text-display-md">
              Catalog Search
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Browse apparel, training gear, and studio electronics.
            </p>
          </div>

          <div className="relative w-full md:w-96">
            <label className="relative flex items-center">
              <span className="sr-only">Search catalog</span>
              <span
                className="material-symbols-outlined pointer-events-none absolute left-3.5 text-[18px] text-light-on-surface-variant"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search merino, runner, ANC, keyboard..."
                className="field py-2.5 pl-10 pr-10"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute right-3 inline-flex h-6 w-6 items-center justify-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container-high hover:text-light-on-surface"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    close
                  </span>
                </button>
              ) : null}
            </label>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Suggestions:
              </span>
              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setQuery(item)}
                  className="rounded-full border border-light-outline-variant bg-light-surface-container-low px-2.5 py-0.5 font-label text-label-sm text-light-on-surface transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-light-surface-container"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-page-margin py-gutter-xl lg:grid-cols-12">
        <aside className="panel flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-3" aria-label="Filters">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Filters</h2>
            <button
              type="button"
              onClick={resetAll}
              className="link-underline font-label text-label-sm"
            >
              Reset all
            </button>
          </div>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-1 font-label text-label-md text-light-on-surface">Category</legend>
            {categoryOptions.map((option) => {
              const count =
                option.key === 'all'
                  ? products.length
                  : products.filter((product) => product.categoryKey === option.key).length
              return (
                <label
                  key={option.key}
                  className="group flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-light-surface-container-low"
                >
                  <input
                    type="radio"
                    name="cat-filter"
                    checked={category === option.key}
                    onChange={() => updateCategory(option.key)}
                    className="h-4 w-4 border-light-outline text-light-primary focus:ring-light-primary"
                  />
                  <span className="font-body text-body-md text-light-on-surface">
                    {option.label} ({count})
                  </span>
                </label>
              )
            })}
          </fieldset>

          <div className="flex flex-col gap-3 border-t border-light-outline-variant pt-4">
            <div className="flex items-center justify-between">
              <h3 className="font-label text-label-md text-light-on-surface">Max Price</h3>
              <span className="font-mono text-mono-sm tabular-nums text-light-primary">
                ${maxPrice}
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="400"
              step="25"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              aria-label="Maximum price"
              className="w-full accent-light-primary"
            />
            <div className="flex items-center justify-between font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
              <span>$100</span>
              <span>$400</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-light-outline-variant pt-4">
            <h3 className="font-label text-label-md text-light-on-surface">Availability</h3>
            <label className="flex cursor-pointer items-center justify-between gap-2">
              <span className="font-body text-body-md text-light-on-surface">In stock only</span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(event) => setInStockOnly(event.target.checked)}
                className="h-4 w-4 rounded border-light-outline text-light-primary focus:ring-light-primary"
              />
            </label>
          </div>
        </aside>

        <section className="flex flex-col gap-6 lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-5 py-3">
            <p className="font-body text-body-md text-light-on-surface" aria-live="polite">
              Showing {results.length} {results.length === 1 ? 'product' : 'products'}
            </p>
            <div className="flex items-center gap-2.5">
              <label htmlFor="sort-select" className="font-label text-label-sm text-light-on-surface-variant">
                Sort by
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="select-field"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {activeFilters.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              {activeFilters.map((label) => (
                <span key={label} className="badge bg-light-surface-container-low text-light-on-surface">
                  {label}
                </span>
              ))}
              <button type="button" onClick={resetAll} className="link-underline font-label text-label-sm">
                Clear all
              </button>
            </div>
          ) : null}

          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="surface flex animate-scale-in flex-col items-center gap-4 px-6 py-16 text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-light-surface-container-low text-light-primary">
                <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                  search_off
                </span>
              </span>
              <div>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  No products match those filters
                </h2>
                <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
                  Try a broader price range or clear the search term.
                </p>
              </div>
              <button type="button" onClick={resetAll} className="btn-secondary btn-md">
                Reset filters
              </button>
            </div>
          )}
        </section>
      </div>
    </StorefrontShell>
  )
}
