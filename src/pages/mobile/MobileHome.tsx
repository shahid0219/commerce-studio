import { Link } from 'react-router-dom'
import { MobileShell } from '../../components/MobileShell'
import { categories, products } from '../../lib/catalog'
import { formatPrice } from '../../lib/hooks'
import { asset } from '../../lib/asset'

export default function MobileHome() {
  return (
    <MobileShell>
      <section className="relative">
        <div className="relative h-[420px] overflow-hidden">
          <img
            src={asset('/assets/generated/hero-lookbook.jpg')}
            alt="Model wearing the autumn edit"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5">
            <span className="w-fit rounded-full border border-light-outline-variant/30 bg-light-surface-container-low px-3 py-1 font-mono text-mono-sm uppercase tracking-[0.12em] text-light-primary backdrop-blur">
              Vol. 03</span>
            <h1 className="font-display text-[clamp(2rem,5vw,2.8rem)] leading-[1.1] text-white">
              Autumn gear,
              <br />
              built for
              <br />
              <span className="text-light-inverse-primary">motion.</span>
            </h1>
            <p className="max-w-[28ch] font-body text-body-md text-on-ink/80">
              Limited-run outerwear, footwear and studio objects finished in warm terracotta.
            </p>
            <Link to="/mobile/search" className="btn-primary btn-lg w-full">
              Shop the edit
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 px-4 pt-6">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-sm text-light-on-surface">Shop by category</h2>
          <Link to="/mobile/search" className="font-label text-label-sm text-light-primary">
            View all
          </Link>
        </div>
        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <Link
              key={category.key}
              to={`/mobile/search?category=${category.key}`}
              className="surface relative w-40 shrink-0 overflow-hidden p-0 active:scale-[0.98]"
            >
              <img src={category.image} alt="" className="h-24 w-full object-cover" />
              <div className="p-3">
                <p className="font-label text-label-md text-light-on-surface">{category.label}</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {category.key === 'fashion'
                    ? 'Outerwear & knitwear'
                    : category.key === 'sports'
                      ? 'Running & strength'
                      : 'Audio & peripherals'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3 px-4 pt-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-label text-label-sm uppercase tracking-[0.12em] text-light-primary">
              Bestsellers
            </p>
            <h2 className="font-headline text-headline-md text-light-on-surface">Most wanted</h2>
          </div>
          <Link to="/mobile/search" className="font-label text-label-sm text-light-primary">
            All
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {products.slice(0, 4).map((product) => (
            <Link
              key={product.id}
              to={`/mobile/product?id=${product.id}`}
              className="surface group overflow-hidden p-0 active:scale-[0.98]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge ? (
                  <span className="absolute left-2 top-2 rounded-full bg-light-surface-container-lowest/90 px-2 py-0.5 font-label text-[10px] uppercase tracking-[0.08em] text-light-primary backdrop-blur">
                    {product.badge}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-col gap-0.5 p-3">
                <p className="line-clamp-2 min-h-[2.5rem] font-label text-label-md leading-tight text-light-on-surface">
                  {product.name}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">{product.category}</p>
                <span className="mt-1 font-mono text-mono-md tabular-nums text-light-on-surface">
                  {formatPrice(product.price)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-4 pt-8">
        <Link
          to="/mobile/product?id=apex-watch"
          className="relative block overflow-hidden rounded-lg border border-light-outline-variant shadow-soft active:scale-[0.99]"
        >
          <img
            src={asset('/assets/generated/product-watch.jpg')}
            alt="Apex Titanium GPS Watch"
            className="h-44 w-full object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/85 to-transparent p-4">
            <span className="font-label text-label-sm uppercase tracking-[0.12em] text-light-primary-container">
              Field tested
            </span>
            <p className="font-headline text-headline-sm text-on-ink">Apex Titanium GPS Watch</p>
            <span className="mt-1 inline-flex items-center gap-1 font-label text-label-sm text-on-ink/80">
              Shop now
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </div>
        </Link>
      </section>

      <section className="mx-4 mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-terracotta/20 bg-light-surface-container-low p-4">
        <div className="flex items-start gap-2">
          <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">
            local_shipping
          </span>
          <div>
            <p className="font-label text-label-sm text-terracotta">Free express</p>
            <p className="font-body text-body-sm text-terracotta">Orders over ₹15,000</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">
            undo
          </span>
          <div>
            <p className="font-label text-label-sm text-light-on-surface">30-day returns</p>
            <p className="font-body text-body-sm text-light-on-surface-variant">No questions asked</p>
          </div>
        </div>
      </section>
    </MobileShell>
  )
}
