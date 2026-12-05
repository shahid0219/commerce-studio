import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../lib/cart'
import type { Product } from '../lib/catalog'
import { formatPrice } from '../lib/hooks'

type ProductCardProps = {
  product: Product
  className?: string
  /** Wide editorial treatment used for the lead product on the homepage. */
  layout?: 'default' | 'lead'
}

function useAddToBag(product: Product) {
  const { add, lastAdded } = useCart()
  return {
    added: lastAdded === product.id,
    addToBag: () =>
      add({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
        size: product.sizes?.[2],
        meta: product.meta,
      }),
  }
}

function AddAction({ added, onClick }: { added: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group/add inline-flex items-center gap-2 border-b pb-1 font-label text-label-md transition-[color,border-color] duration-200 ${
        added
          ? 'border-success/40 text-success'
          : 'border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary'
      }`}
    >
      <span
        className="material-symbols-outlined text-[15px] transition-transform duration-300 ease-surface-enter group-hover/add:rotate-90"
        aria-hidden="true"
      >
        {added ? 'check' : 'add'}
      </span>
      <span>{added ? 'Added to bag' : 'Add to bag'}</span>
    </button>
  )
}

export function ProductCard({ product, className = '', layout = 'default' }: ProductCardProps) {
  const [loaded, setLoaded] = useState(false)
  const { added, addToBag } = useAddToBag(product)

  if (layout === 'lead') {
    return (
      <article className={`group grid grid-cols-1 overflow-hidden rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest md:grid-cols-12 ${className}`}>
        <Link
          to={`/product/${product.id}`}
          aria-label={`View ${product.name}`}
          className="frame relative md:col-span-7 lg:max-h-[560px]"
        >
          {!loaded ? <span className="skeleton absolute inset-0" aria-hidden="true" /> : null}
          <img
            src={product.image}
            alt={product.name}
            onLoad={() => setLoaded(true)}
            className={`aspect-[4/3] h-full w-full object-cover object-top md:aspect-auto md:min-h-[430px] lg:min-h-[525px] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-light-surface/90 px-3 py-1 font-mono text-mono-sm uppercase tracking-[0.16em] text-light-on-surface backdrop-blur">
            Lead edit
          </span>
        </Link>

        <div className="flex flex-col justify-between gap-8 p-6 md:col-span-5 md:p-9 lg:p-10">
          <div className="flex flex-col gap-4">
            <p className="meta-label text-light-primary">{product.category}</p>
            <h3 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] text-light-on-surface">
              <Link to={`/product/${product.id}`} className="transition-colors duration-200 hover:text-light-primary">
                {product.name}
              </Link>
            </h3>
            <p className="max-w-sm font-body text-body-md text-light-on-surface-variant">
              {product.description} Cut in limited runs for the autumn release, finished by hand in
              small ateliers.
            </p>
          </div>

          <dl className="flex flex-col gap-2 border-t pt-4 hairline">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="meta-label">Colourway</dt>
              <dd className="flex items-center gap-1.5" aria-label="Ochre, ink and cream">
                {['bg-light-primary', 'bg-ink', 'bg-light-surface-container-high'].map((swatch) => (
                  <span
                    key={swatch}
                    className={`h-3.5 w-3.5 rounded-full ring-1 ring-light-outline-variant/70 ${swatch}`}
                  />
                ))}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="meta-label">Sizes</dt>
              <dd className="font-body text-body-sm text-light-on-surface">
                {product.sizes?.join(' · ') ?? 'One size'}
              </dd>
            </div>
          </dl>

          <div className="flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-4 border-t pt-5 hairline">
              <span className="font-mono text-headline-sm tabular-nums text-light-on-surface">
                {formatPrice(product.price)}
              </span>
              <span className="meta-label">Free express shipping</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <AddAction added={added} onClick={addToBag} />
              <Link
                to={`/product/${product.id}`}
                className="group/link inline-flex items-center gap-2 font-label text-label-md text-light-on-surface-variant transition-colors hover:text-light-on-surface"
              >
                View details
                <span
                  className="material-symbols-outlined text-[16px] transition-transform duration-300 ease-surface-enter group-hover/link:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className={`group flex h-full flex-col ${className}`}>
      <Link
        to={`/product/${product.id}`}
        aria-label={`View ${product.name}`}
        className="frame relative rounded-2xl border border-light-outline-variant bg-light-surface-container-low shadow-soft"
      >
        {!loaded ? <span className="skeleton absolute inset-0" aria-hidden="true" /> : null}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`aspect-[3/4] h-full w-full object-cover rounded-2xl transition-transform duration-500 ease-surface-enter hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-terracotta/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-terracotta backdrop-blur">
            {product.badge}
          </span>
        ) : null}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-terracotta/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-1 pt-3">
        <div className="flex items-baseline justify-between gap-2">
          <span className="meta-label text-light-primary">{product.category}</span>
          <span className="font-mono text-mono-sm tabular-nums text-light-on-surface">
            {formatPrice(product.price)}
          </span>
        </div>
                  <h3 className="font-headline text-headline-xs text-light-on-surface">
          <Link to={`/product/${product.id}`} className="transition-colors duration-200 hover:text-light-primary">
            {product.name}
          </Link>
        </h3>
              <p className="line-clamp-1 font-body text-body-xxs text-light-on-surface-variant">
                {product.description}
              </p>
        <div className="pt-2">
          <AddAction added={added} onClick={addToBag} />
        </div>
      </div>
    </article>
  )
}