import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { MobileShell } from '../../components/MobileShell'
import { useCart } from '../../lib/cart'
import { findProduct, products } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'

export default function MobileProduct() {
  const [params] = useSearchParams()
  const product = findProduct(params.get('id') ?? '') ?? products[0]
  const gallery = useMemo(
    () => (product.gallery?.length ? product.gallery.map((image) => image.src) : [product.image]),
    [product],
  )
  const [activeImage, setActiveImage] = useState(0)
  const [size, setSize] = useState(product.sizes?.[2] ?? product.meta ?? 'One size')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { add, count } = useCart()
  const navigate = useNavigate()

  function addToBag() {
    add({
      id: product.id,
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      size,
      meta: product.meta,
    }, qty)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2200)
  }

  return (
    <MobileShell title={product.name} back="/mobile/search">
      <div className="relative">
        <img
          key={activeImage}
          src={gallery[activeImage]}
          alt={product.name}
          className="h-[360px] w-full animate-fade-in object-cover"
        />
        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-light-surface/90 px-2.5 py-1 font-label text-label-sm text-light-primary backdrop-blur">
            {product.badge}
          </span>
        ) : null}
        {gallery.length > 1 ? (
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-full bg-ink/60 px-2.5 py-1 font-mono text-mono-sm text-on-ink backdrop-blur">
            {activeImage + 1} / {gallery.length}
          </span>
        ) : null}
      </div>

      <div className={`flex gap-2 px-4 pt-3 ${gallery.length > 1 ? '' : 'hidden'}`}>
        {gallery.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveImage(index)}
            aria-label={`View image ${index + 1}`}
            aria-pressed={activeImage === index}
            className={`h-16 w-16 overflow-hidden rounded-DEFAULT border-2 transition-[border-color,opacity] ${
              activeImage === index
                ? 'border-light-primary'
                : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            <img src={image} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-5 px-4 pb-40 pt-5">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h1 className="font-headline text-headline-md text-light-on-surface">{product.name}</h1>
            <span className="shrink-0 font-mono text-mono-md tabular-nums text-light-primary">
              {formatPrice(product.price)}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px] text-light-primary" aria-hidden="true">
              star
            </span>
            <span className="font-label text-label-sm text-light-on-surface">4.8</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">· 126 reviews</span>
          </div>
          <p className="mt-3 font-body text-body-md text-light-on-surface-variant">{product.description}</p>
        </div>

        {product.sizes ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h2 className="font-label text-label-md text-light-on-surface">Select size</h2>
              <span className="font-label text-label-sm text-light-primary">Size guide</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSize(option)}
                  aria-pressed={size === option}
                  className={`min-w-11 rounded-DEFAULT border-2 px-3 py-2 font-label text-label-md transition-all ${
                    size === option
                      ? 'border-light-primary bg-light-surface-container-low text-light-on-surface'
                      : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-outline'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex items-center justify-between rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low p-2">
          <span className="pl-2 font-label text-label-md text-light-on-surface">Quantity</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setQty((value) => Math.max(1, value - 1))}
              disabled={qty <= 1}
              className="btn-icon h-8 w-8 disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                remove
              </span>
            </button>
            <span className="min-w-4 text-center font-mono text-mono-md tabular-nums">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((value) => Math.min(9, value + 1))}
              className="btn-icon h-8 w-8"
              aria-label="Increase quantity"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                add
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: 'local_shipping', title: 'Free express', note: 'Over ₹15,000' },
            { icon: 'undo', title: '30-day returns', note: 'No questions asked' },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest p-3"
            >
              <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                {item.icon}
              </span>
              <div>
                <p className="font-label text-label-sm text-light-on-surface">{item.title}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">{item.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <Link
            to={`/mobile/search?category=${product.categoryKey}`}
            className="link-underline font-label text-label-md"
          >
            More from {product.category}
          </Link>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-[calc(72px+env(safe-area-inset-bottom))] z-20 border-t border-light-outline-variant bg-light-surface/95 px-4 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="font-body text-body-sm text-light-on-surface-variant">Total</span>
            <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
              {formatPrice(product.price * qty)}
            </span>
          </div>
          <button type="button" onClick={addToBag} className="btn-primary btn-md flex-1">
            {added ? (
              <>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  check
                </span>
                Added to bag
              </>
            ) : (
              'Add to Bag'
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              addToBag()
              navigate('/mobile/bag')
            }}
            className="btn btn-md bg-ink text-on-ink hover:opacity-90"
            aria-label="Buy now"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              bolt
            </span>
            <span className="sr-only">Buy now</span>
          </button>
        </div>
        {count > 0 ? (
          <p className="mt-1.5 text-center font-body text-body-sm text-light-on-surface-variant">
            {count} {count === 1 ? 'item' : 'items'} in your bag
          </p>
        ) : null}
      </div>
    </MobileShell>
  )
}
