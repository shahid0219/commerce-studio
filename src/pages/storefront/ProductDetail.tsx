import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ProductCard } from '../../components/ProductCard'
import { Reveal } from '../../components/Reveal'
import { StorefrontShell } from '../../components/StorefrontShell'
import { useCart } from '../../lib/cart'
import { products } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'

const product = products[0]

const gallery = [
  { src: '/assets/generated/product-overshirt.jpg', alt: 'Merino Wool Overshirt front view', label: 'Front view' },
  { src: '/assets/generated/product-overshirt-detail.jpg', alt: 'Collar and horn button detail', label: 'Fabric detail' },
  { src: '/assets/generated/product-overshirt.jpg', alt: 'Merino Wool Overshirt back silhouette', label: 'Back view' },
  { src: '/assets/generated/hero-lookbook.jpg', alt: 'Merino Wool Overshirt editorial styling', label: 'Styled' },
]

const colors = [
  { name: 'Warm Ochre', swatch: 'bg-light-primary' },
  { name: 'Slate Ink', swatch: 'bg-ink' },
  { name: 'Alabaster Cream', swatch: 'bg-light-surface-container-high' },
]

const sizes = ['XS', 'S', 'M', 'L', 'XL']
const stock = 14

export default function ProductDetail() {
  const [activeImage, setActiveImage] = useState(0)
  const [color, setColor] = useState(colors[0].name)
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { add } = useCart()
  const navigate = useNavigate()

  const related = products.filter((item) => item.id !== product.id).slice(0, 4)

  function addToCart(goToCheckout = false) {
    add(
      {
        id: `${product.id}-${color}-${size}`.toLowerCase().replace(/\s+/g, '-'),
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
        size,
        meta: `${color} / ${size}`,
      },
      qty,
    )
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1800)
    if (goToCheckout) navigate('/checkout')
  }

  return (
    <StorefrontShell variant="sections">
      <div className="mx-auto max-w-7xl px-page-margin pt-gutter-lg">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant"
        >
          <Link to="/" className="transition-colors hover:text-light-on-surface">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/search?category=fashion" className="transition-colors hover:text-light-on-surface">
            Fashion &amp; Clothing
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface">{product.name}</span>
        </nav>

        <section className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="group relative aspect-square overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low shadow-card">
              <img
                key={gallery[activeImage].src}
                src={gallery[activeImage].src}
                alt={gallery[activeImage].alt}
                className="h-full w-full animate-fade-in object-cover transition-transform duration-700 ease-surface-enter group-hover:scale-[1.06]"
              />
              <span className="badge absolute left-4 top-4 bg-light-surface-container-lowest/95 text-light-on-surface shadow-soft backdrop-blur">
                {product.badge}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {gallery.map((image, index) => (
                <button
                  key={image.label}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show ${image.label}`}
                  aria-pressed={activeImage === index}
                  className={`aspect-square overflow-hidden rounded-lg border-2 bg-light-surface-container-low transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-soft ${
                    activeImage === index
                      ? 'border-light-primary shadow-soft'
                      : 'border-light-outline-variant'
                  }`}
                >
                  <img src={image.src} alt={image.alt} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-primary">{product.category}</span>
                <span
                  role="status"
                  className="badge bg-success-container text-on-success-container"
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                  In Stock · {stock} left
                </span>
              </div>
              <h1 className="font-display text-display-md-mobile text-light-on-surface md:text-display-md">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-3">
                <span className="font-headline text-headline-lg tabular-nums text-light-on-surface">
                  {formatPrice(product.price)}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  SKU: CS-FSH-042
                </span>
              </div>
            </div>

            <p className="max-w-prose font-body text-body-md text-light-on-surface-variant">
              Tailored from double-faced 420gsm Italian merino wool in warm ochre. Finished with
              natural horn buttons, reinforced chest pockets, and a relaxed boxy drape.
            </p>

            <fieldset className="flex flex-col gap-2.5">
              <legend className="mb-1 flex w-full items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">Color</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">{color}</span>
              </legend>
              <div className="flex items-center gap-3">
                {colors.map((option) => (
                  <button
                    key={option.name}
                    type="button"
                    aria-label={option.name}
                    aria-pressed={color === option.name}
                    onClick={() => setColor(option.name)}
                    className={`h-9 w-9 rounded-full ${option.swatch} transition-[transform,box-shadow] duration-200 hover:scale-105 ${
                      color === option.name
                        ? 'ring-2 ring-light-primary ring-offset-2 ring-offset-light-surface'
                        : 'border border-light-outline-variant'
                    }`}
                  />
                ))}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-2.5">
              <legend className="mb-1 flex w-full items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">Size</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  True to size
                </span>
              </legend>
              <div className="grid grid-cols-5 gap-2">
                {sizes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={size === option}
                    onClick={() => setSize(option)}
                    className={`rounded-DEFAULT border py-2.5 font-label text-label-md transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] ${
                      size === option
                        ? 'border-light-primary bg-light-surface-container-low text-light-on-surface shadow-soft'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1.5 shadow-soft">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                    disabled={qty <= 1}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container-low disabled:opacity-35"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      remove
                    </span>
                  </button>
                  <span className="w-10 text-center font-mono text-mono-md tabular-nums text-light-on-surface">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((value) => Math.min(stock, value + 1))}
                    disabled={qty >= stock}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container-low disabled:opacity-35"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart()}
                  className={`btn btn-lg flex-1 ${added ? 'bg-success text-on-success' : 'btn-primary'}`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {added ? 'check' : 'add_shopping_cart'}
                  </span>
                  <span>{added ? 'Added to Cart' : 'Add to Cart'}</span>
                </button>
              </div>
              <button type="button" onClick={() => addToCart(true)} className="btn-secondary btn-lg w-full">
                Buy Now
              </button>
            </div>

            <div className="flex flex-col gap-3 border-t border-light-outline-variant pt-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                  local_shipping
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Free express shipping · Arrives in 2–3 business days
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                  verified
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  30-day complimentary returns and size exchanges
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-gutter-xl border-t border-light-outline-variant pt-gutter-lg">
          <Reveal className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-headline text-headline-lg text-light-on-surface">Related Products</h2>
            <Link to="/search" className="link-underline font-label text-label-md">
              View full catalog
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item, index) => (
              <Reveal key={item.id} delay={index * 70} className="h-full">
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </section>
        <div className="pb-section" />
      </div>
    </StorefrontShell>
  )
}
