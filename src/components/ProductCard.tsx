import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../lib/cart'
import type { Product } from '../lib/catalog'
import { formatPrice } from '../lib/hooks'

type ProductCardProps = {
  product: Product
  className?: string
}

export function ProductCard({ product, className = '' }: ProductCardProps) {
  const { add, lastAdded } = useCart()
  const [loaded, setLoaded] = useState(false)
  const added = lastAdded === product.id

  return (
    <article
      className={`group surface surface-hover flex h-full flex-col overflow-hidden ${className}`}
    >
      <Link
        to="/product"
        aria-label={`View ${product.name}`}
        className="relative block aspect-square overflow-hidden bg-light-surface-container-low"
      >
        {!loaded ? <span className="skeleton absolute inset-0" aria-hidden="true" /> : null}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-[transform,opacity] duration-700 ease-surface-enter group-hover:scale-[1.05] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {product.badge ? (
          <span className="badge absolute left-3 top-3 bg-light-surface-container-lowest/95 text-light-on-surface shadow-soft backdrop-blur">
            {product.badge}
          </span>
        ) : null}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-light-primary">{product.category}</span>
            <span className="shrink-0 font-mono text-mono-md tabular-nums text-light-on-surface">
              {formatPrice(product.price)}
            </span>
          </div>
          <h3 className="font-headline text-headline-sm text-light-on-surface">
            <Link to="/product" className="link-underline text-light-on-surface hover:text-light-primary">
              {product.name}
            </Link>
          </h3>
          <p className="line-clamp-2 font-body text-body-sm text-light-on-surface-variant">
            {product.description}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            add({
              id: product.id,
              name: product.name,
              category: product.category,
              price: product.price,
              image: product.image,
              size: product.sizes?.[2],
              meta: product.meta,
            })
          }
          className={`btn btn-md w-full ${added ? 'bg-success text-on-success' : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container hover:shadow-primary-hover'}`}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            {added ? 'check' : 'add_shopping_cart'}
          </span>
          <span>{added ? 'Added to Bag' : 'Add to Bag'}</span>
        </button>
      </div>
    </article>
  )
}
