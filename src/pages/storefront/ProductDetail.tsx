import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ProductCard } from '../../components/ProductCard'
import { Reveal } from '../../components/Reveal'
import { StorefrontShell } from '../../components/StorefrontShell'
import { useCart } from '../../lib/cart'
import { products, findProduct } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'
import { asset } from '../../lib/asset'

const colors = [
  { name: 'Warm Ochre', swatch: 'bg-light-primary' },
  { name: 'Slate Ink', swatch: 'bg-ink' },
  { name: 'Alabaster Cream', swatch: 'bg-light-surface-container-high' },
]

const sizes = ['XS', 'S', 'M', 'L', 'XL']
const stock = 14

const specs = [
  { label: 'Composition', value: '100% Italian merino' },
  { label: 'Weight', value: '420 gsm double-faced' },
  { label: 'Origin', value: 'Made in Portugal' },
  { label: 'Care', value: 'Dry clean, cool iron' },
]

const detailRows = [
  {
    title: 'Fit & sizing',
    body: 'Relaxed boxy drape with a dropped shoulder. The model wears M at 186 cm. Take your usual size for a clean layering fit, or size down for a sharper shoulder.',
  },
  {
    title: 'Fabric & construction',
    body: 'Double-faced 420gsm merino from a Biella mill, bound at the seams so no lining is needed. Natural horn buttons, reinforced chest pockets, bar-tacked stress points.',
  },
  {
    title: 'Shipping & returns',
    body: 'Free express shipping over ₹15,000, dispatched the same day before 2:00 PM. Complimentary returns and size exchanges within 30 days.',
  },
]

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const product = findProduct(id || 'merino-overshirt') || products[0]
  const fallbackGallery = [
    { src: product.image, alt: product.name, label: 'Front' },
    { src: asset('/assets/generated/product-overshirt-model.jpg'), alt: 'Worn on body', label: 'On body' },
    { src: asset('/assets/generated/product-overshirt-detail.jpg'), alt: 'Fabric detail', label: 'Fabric' },
  ]
  const gallery = product.gallery ?? fallbackGallery
  const [activeImage, setActiveImage] = useState(0)
  const [color, setColor] = useState(colors[0].name)
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { add } = useCart()
  const navigate = useNavigate()

  const related = products.filter((item) => item.id !== product.id).slice(0, 3)
  const current = gallery[activeImage]

  function addToCart(goToCheckout = false) {
    add(
      {
        id: `${product.id}-${color}-${size}`.toLowerCase().replace(/\s+/g, '-'),
        productId: product.id,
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
          className="flex items-center gap-2.5 font-mono text-mono-sm uppercase tracking-[0.14em] text-light-on-surface-variant"
        >
          <Link to="/" className="transition-colors hover:text-light-on-surface">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/search?category=${product.categoryKey}`}
            className="transition-colors hover:text-light-on-surface"
          >
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-light-on-surface">{product.name}</span>
        </nav>

        <section className="mt-4 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Gallery */}
          <div className="flex flex-col gap-4 lg:col-span-7 lg:flex-row-reverse lg:gap-4">
            <div className="frame group relative flex-1 rounded-lg border border-light-outline-variant">
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
                className="aspect-[4/5] h-full w-full animate-fade-in object-cover"
              />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
                {product.badge ? (
                  <span className="rounded-full bg-light-surface/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-light-primary backdrop-blur">
                    {product.badge}
                  </span>
                ) : (
                  <span />
                )}
                <span className="rounded-full bg-light-surface/70 px-2.5 py-1 font-mono text-[10px] tabular-nums text-light-on-surface-variant backdrop-blur">
                  {String(activeImage + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <span className="font-mono text-mono-sm uppercase tracking-[0.16em] text-white mix-blend-difference">
                  {current.label}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveImage((index) => (index + 1) % gallery.length)}
                  className="inline-flex items-center gap-2 rounded-full bg-light-surface/90 px-3.5 py-2 font-label text-label-sm text-light-on-surface backdrop-blur transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-light-surface"
                >
                  Next view
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            <div className="flex gap-2 lg:w-[60px] lg:flex-col">
              {gallery.map((image, index) => (
                <button
                  key={image.label}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show ${image.label}`}
                  aria-pressed={activeImage === index}
                  className={`relative aspect-[3/4] flex-1 overflow-hidden rounded-DEFAULT border bg-light-surface-container-low transition-[border-color,opacity] duration-200 lg:flex-none ${
                    activeImage === index
                      ? 'border-light-primary'
                      : 'border-light-outline-variant opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={image.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Buy column */}
          <div className="flex flex-col gap-7 lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="meta-label text-light-primary">{product.category}</span>
                <span className="numeral">SKU CS-FSH-042</span>
              </div>

              <h1 className="font-display text-display-lg text-light-on-surface">{product.name}</h1>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <span className="font-mono text-headline-md tabular-nums text-light-on-surface">
                  {formatPrice(product.price)}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  incl. duties · 2 colours
                </span>
                <span className="ml-auto inline-flex items-center gap-1.5">
                  <span className="inline-flex text-light-primary" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <span
                        key={star}
                        className="material-symbols-outlined text-[15px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </span>
                  <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                    4.8 (126)
                  </span>
                </span>
              </div>

              <p className="border-t pt-4 font-body text-body-md leading-relaxed text-light-on-surface-variant hairline">
                Tailored from double-faced 420gsm Italian merino in warm ochre. Finished with natural
                horn buttons, reinforced chest pockets and a relaxed boxy drape that holds its shape
                through the season.
              </p>
            </div>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-1 flex w-full items-baseline justify-between">
                <span className="font-label text-label-md text-light-on-surface">Colour</span>
                <span className="numeral">{color}</span>
              </legend>
              <div className="flex items-center gap-3">
                {colors.map((option) => (
                  <button
                    key={option.name}
                    type="button"
                    aria-label={option.name}
                    aria-pressed={color === option.name}
                    onClick={() => setColor(option.name)}
                    className={`relative h-10 w-10 rounded-full ${option.swatch} transition-[transform,box-shadow] duration-200 hover:scale-105 ease-out ${
                      color === option.name
                        ? 'ring-2 ring-light-primary ring-offset-2 ring-offset-light-surface'
                        : 'ring-1 ring-light-outline-variant'
                    }`}
                  />
                ))}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-1 flex w-full items-baseline justify-between">
                <span className="font-label text-label-md text-light-on-surface">Size</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Fits true to size
                </span>
              </legend>
              <div className="grid grid-cols-5 gap-1">
                {sizes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={size === option}
                    onClick={() => setSize(option)}
                    className={`border py-2.5 font-mono text-mono-md transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] ${
                      size === option
                        ? 'border-light-on-surface bg-light-on-surface text-light-surface'
                        : 'border-light-outline-variant bg-transparent text-light-on-surface hover:border-light-outline'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <p className="inline-flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant">
                <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                In stock — only {stock} left in {color}
              </p>
            </fieldset>

            <div className="flex flex-col gap-3">
              <div className="flex items-stretch gap-3">
                <div className="inline-flex items-center border border-light-outline-variant">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                    disabled={qty <= 1}
                    className="inline-flex h-full w-10 items-center justify-center text-light-on-surface transition-colors hover:bg-light-surface-container-low disabled:opacity-35"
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
                    className="inline-flex h-full w-10 items-center justify-center text-light-on-surface transition-colors hover:bg-light-surface-container-low disabled:opacity-35"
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
                  <span>{added ? 'Added to bag' : 'Add to bag'}</span>
                </button>
              </div>
              <button type="button" onClick={() => addToCart(true)} className="btn-secondary btn-lg w-full">
                Buy it now — {formatPrice(product.price * qty)}
              </button>
            </div>

            <div className="flex flex-col divide-y divide-light-outline-variant/70 border-y border-light-outline-variant/70">
              {detailRows.map((row) => (
                <details key={row.title} className="group/detail">
                  <summary className="flex cursor-pointer items-center justify-between gap-3 py-3.5 font-label text-label-md text-light-on-surface [&::-webkit-details-marker]:hidden">
                    {row.title}
                    <span
                      className="material-symbols-outlined text-[18px] text-light-on-surface-variant transition-transform duration-300 group-open/detail:rotate-45"
                      aria-hidden="true"
                    >
                      add
                    </span>
                  </summary>
                  <p className="pb-4 font-body text-body-sm leading-relaxed text-light-on-surface-variant">
                    {row.body}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Detail band */}
        <section className="mt-section grid grid-cols-1 items-center gap-6 border-t pt-section hairline lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <div className="frame rounded-lg border border-light-outline-variant">
              <img
                src={asset('/assets/generated/product-overshirt-detail.jpg')}
                alt="Close-up of the felted merino collar and horn button"
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="eyebrow">Fabric study</p>
            <h2 className="font-display text-display-lg text-light-on-surface">
              A coat weight that behaves like knitwear
            </h2>
            <p className="max-w-prose font-body text-body-md text-light-on-surface-variant">
              Double-facing means two finished faces are bonded and bound together — no lining, no
              bulk, and a seam that reads as a stitch line rather than a fold. It is the reason the
              overshirt moves like a cardigan but holds a structured shoulder.
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-6 hairline">
              {specs.map((spec) => (
                <div key={spec.label} className="flex flex-col gap-1">
                  <dt className="meta-label">{spec.label}</dt>
                  <dd className="font-body text-body-md text-light-on-surface">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Related */}
        <section className="mt-16 pb-4 lg:mt-20">
          <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4 border-t pt-6 hairline">
            <div>
              <p className="eyebrow">Completes the look</p>
              <h2 className="mt-3 font-display text-display-xl text-light-on-surface">
                Worn with
              </h2>
            </div>
            <Link to="/search" className="quiet-action">
              View full catalog
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.id} delay={index * 80} className="h-full">
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </StorefrontShell>
  )
}
