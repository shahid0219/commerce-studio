import { Link } from 'react-router-dom'

export default function MobileProduct() {
  return (
    <>
      <div className="min-h-[884px] flex flex-col max-w-md mx-auto">
        <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant px-4 h-14 flex items-center justify-between gap-3">
          <Link to="/mobile/search" aria-label="Back to Catalog" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <span className="font-headline text-headline-sm text-light-on-surface truncate" data-design-text-token="headline-sm">
            Merino Overshirt
          </span>
          <Link to="/mobile/bag" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" aria-label="Open shopping bag, 3 items" className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              shopping_bag
            </span>
            <span id="mob-bag-badge" className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 rounded-full bg-light-primary text-light-on-primary font-mono tabular-nums">
              <span className="text-label-sm" data-design-text-token="label-sm">
                3
              </span>
            </span>
          </Link>
        </header>
        <main className="flex-1 px-4 py-4 pb-8 flex flex-col gap-4">
          <div className="flex flex-col gap-2.5">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-light-surface-container-low border border-light-outline-variant">
              <img id="mob-main-img" src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <button type="button" data-img="../../images/prod_coat.jpg" className="mob-thumb aspect-square rounded-DEFAULT overflow-hidden border-2 border-light-primary">
                <img src="/assets/generated/product-overshirt.jpg" alt="Front" className="w-full h-full object-cover" />
              </button>
              <button type="button" data-img="../../images/prod_coat_detail1.jpg" className="mob-thumb aspect-square rounded-DEFAULT overflow-hidden border border-light-outline-variant">
                <img src="/assets/generated/product-overshirt-detail.jpg" alt="Detail" className="w-full h-full object-cover" />
              </button>
              <button type="button" data-img="../../images/prod_coat_detail2.jpg" className="mob-thumb aspect-square rounded-DEFAULT overflow-hidden border border-light-outline-variant">
                <img src="/assets/generated/product-overshirt.jpg" alt="Back" className="w-full h-full object-cover" />
              </button>
              <button type="button" data-img="../../images/cat_fashion.jpg" className="mob-thumb aspect-square rounded-DEFAULT overflow-hidden border border-light-outline-variant">
                <img src="/assets/generated/product-overshirt.jpg" alt="Styled" className="w-full h-full object-cover" />
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
                Fashion &amp; Clothing
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                In Stock · 14 left
              </span>
            </div>
            <h1 className="font-display text-display-md-mobile text-light-on-surface" data-design-text-token="display-md-mobile">
              Merino Wool Overshirt
            </h1>
            <span className="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">
              $215.00
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
             Double-faced 420gsm Italian merino wool in warm ochre with natural horn buttons and a relaxed boxy drape. 
          </p>
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
              Select Size
            </span>
            <div className="grid grid-cols-5 gap-2">
              <button type="button" className="mob-size py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md">
                <span data-design-text-token="label-md">
                  XS
                </span>
              </button>
              <button type="button" className="mob-size py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md">
                <span data-design-text-token="label-md">
                  S
                </span>
              </button>
              <button type="button" className="mob-size py-2.5 rounded-DEFAULT bg-light-surface-container-low border-2 border-light-primary text-light-on-surface font-label text-label-md">
                <span data-design-text-token="label-md">
                  M
                </span>
              </button>
              <button type="button" className="mob-size py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md">
                <span data-design-text-token="label-md">
                  L
                </span>
              </button>
              <button type="button" className="mob-size py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md">
                <span data-design-text-token="label-md">
                  XL
                </span>
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
              Quantity
            </span>
            <div className="inline-flex items-center rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-2 py-1">
              <button id="mob-qty-dec" type="button" aria-label="Decrease quantity" className="w-9 h-9 rounded-full inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  remove
                </span>
              </button>
              <span id="mob-qty-val" className="w-8 text-center font-mono text-mono-md tabular-nums" data-design-text-token="mono-md">
                1
              </span>
              <button id="mob-qty-inc" type="button" aria-label="Increase quantity" className="w-9 h-9 rounded-full inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  add
                </span>
              </button>
            </div>
          </div>
        </main>
        <div className="sticky bottom-0 z-30 bg-light-surface border-t border-light-outline-variant p-4 flex items-center gap-3">
          <button id="mob-add-cart" type="button" className="flex-1 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shrink-0">
            <span data-design-text-token="label-md">
              Add to Cart
            </span>
          </button>
          <Link to="/mobile/checkout" className="flex-1 py-3 rounded-full bg-ink text-on-ink font-label text-label-md text-center shrink-0">
            <span data-design-text-token="label-md">
              Buy Now
            </span>
          </Link>
        </div>
      </div>
    </>
  )
}
