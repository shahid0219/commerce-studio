import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { MobileShell } from '../../components/MobileShell'
import { categories, products } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'

const sorts = ['Featured', 'Price ↑', 'Price ↓'] as const

export default function MobileSearch() {
  const [params, setParams] = useSearchParams()
  const categoryParam = params.get('category') as 'fashion' | 'sports' | 'electronics' | null
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [sort, setSort] = useState<(typeof sorts)[number]>('Featured')

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = products.filter((product) => {
      const matchesTerm =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
      const matchesCategory = !categoryParam || product.categoryKey === categoryParam
      return matchesTerm && matchesCategory
    })
    if (sort === 'Price ↑') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'Price ↓') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [query, categoryParam, sort])

  return (
    <MobileShell title="Catalog" back="/mobile">
      <div className="sticky top-14 z-20 flex flex-col gap-3 border-b border-light-outline-variant bg-light-surface/95 px-4 pb-3 pt-3 backdrop-blur-xl">
        <label className="relative flex items-center">
          <span className="sr-only">Search products</span>
          <span className="material-symbols-outlined pointer-events-none absolute left-3.5 text-[20px] text-light-on-surface-variant" aria-hidden="true">
            search
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              if (event.target.value) setParams({})
            }}
            placeholder="Search the catalog"
            className="field pl-11"
          />
        </label>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Link
            to="/mobile/search"
            onClick={() => setQuery('')}
            className={`chip shrink-0 ${!categoryParam ? 'chip-active' : 'chip-idle'}`}
          >
            All
          </Link>
          {categories.map((category) => (
            <Link
              key={category.key}
              to={`/mobile/search?category=${category.key}`}
              className={`chip shrink-0 ${categoryParam === category.key ? 'chip-active' : 'chip-idle'}`}
            >
              {category.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <p className="font-body text-body-sm text-light-on-surface-variant">
          {results.length} {results.length === 1 ? 'product' : 'products'}
        </p>
        <div className="flex items-center gap-1">
          {sorts.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSort(option)}
              aria-pressed={sort === option}
              className={`rounded-full px-2.5 py-1 font-label text-label-sm transition-colors ${
                sort === option
                  ? 'bg-ink text-on-ink'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="flex animate-fade-in flex-col items-center gap-3 px-6 py-20 text-center">
          <span className="material-symbols-outlined text-[32px] text-light-primary" aria-hidden="true">
            search_off
          </span>
          <p className="font-headline text-headline-sm text-light-on-surface">No matches</p>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Try another keyword or browse every category.
          </p>
          <Link to="/mobile/search" onClick={() => setQuery('')} className="btn-secondary btn-sm mt-1">
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 px-4 py-4">
          {results.map((product) => (
            <Link
              key={product.id}
              to={`/mobile/product?id=${product.id}`}
              className="surface group overflow-hidden p-0 active:scale-[0.98]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge ? (
                  <span className="absolute left-2 top-2 rounded-full bg-light-surface-container-lowest/90 px-2 py-0.5 font-label text-[10px] uppercase tracking-[0.08em] text-light-primary backdrop-blur">
                    {product.badge}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-col gap-0.5 p-3">
                <p className="truncate font-label text-label-md text-light-on-surface">{product.name}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">{product.meta}</p>
                <span className="mt-1 font-mono text-mono-md tabular-nums text-light-on-surface">
                  {formatPrice(product.price)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </MobileShell>
  )
}
