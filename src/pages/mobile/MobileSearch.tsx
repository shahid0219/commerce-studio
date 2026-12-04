import { Link } from 'react-router-dom'

export default function MobileSearch() {
  return (
    <>
      <div className="min-h-[884px] flex flex-col max-w-md mx-auto">
        <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant px-4 h-14 flex items-center justify-between gap-3">
          <Link to="/mobile" aria-label="Back to Home" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <h1 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
            Catalog Search
          </h1>
          <Link to="/mobile/bag" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" aria-label="Open shopping bag, 3 items" className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              shopping_bag
            </span>
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 rounded-full bg-light-primary text-light-on-primary font-mono tabular-nums">
              <span className="text-label-sm" data-design-text-token="label-sm">
                3
              </span>
            </span>
          </Link>
        </header>
        <main className="flex-1 px-4 py-4 flex flex-col gap-4">
          <div className="relative flex items-center">
            <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">
              search
            </span>
            <input id="mob-search" type="search" placeholder="Search merino, runner, ANC..." className="w-full pl-10 pr-4 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button type="button" data-cat="all" className="mob-chip shrink-0 px-3.5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
              <span data-design-text-token="label-sm">
                All (6)
              </span>
            </button>
            <button type="button" data-cat="fashion" className="mob-chip shrink-0 px-3.5 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-sm">
              <span data-design-text-token="label-sm">
                Fashion
              </span>
            </button>
            <button type="button" data-cat="sports" className="mob-chip shrink-0 px-3.5 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-sm">
              <span data-design-text-token="label-sm">
                Sports
              </span>
            </button>
            <button type="button" data-cat="electronics" className="mob-chip shrink-0 px-3.5 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-sm">
              <span data-design-text-token="label-sm">
                Electronics
              </span>
            </button>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span id="mob-count" className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
              6 products
            </span>
            <select aria-label="Sort products" className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface">
              <option>
                Sort: Featured
              </option>
              <option>
                Price: Low to High
              </option>
              <option>
                Price: High to Low
              </option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3 items-stretch">
            <article data-cat="fashion" data-name="Merino Wool Overshirt" className="mob-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
              <Link to="/mobile/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-full h-full object-cover" />
              </Link>
              <div className="p-3 flex flex-col gap-1.5">
                <Link to="/mobile/product" className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Merino Overshirt
                </Link>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  $215.00
                </span>
              </div>
            </article>
            <article data-cat="sports" data-name="Tempo Carbon Runner" className="mob-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
              <Link to="/mobile/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-full h-full object-cover" />
              </Link>
              <div className="p-3 flex flex-col gap-1.5">
                <Link to="/mobile/product" className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Tempo Runner
                </Link>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  $178.00
                </span>
              </div>
            </article>
            <article data-cat="electronics" data-name="Studio ANC Headphones" className="mob-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
              <Link to="/mobile/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                <img src="/assets/stitch-image-1.jpg" alt="Studio ANC Headphones" className="w-full h-full object-cover" />
              </Link>
              <div className="p-3 flex flex-col gap-1.5">
                <Link to="/mobile/product" className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Studio ANC
                </Link>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  $289.00
                </span>
              </div>
            </article>
            <article data-cat="electronics" data-name="Tactile 65% Keyboard" className="mob-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
              <Link to="/mobile/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                <img src="/assets/stitch-image-4.jpg" alt="Tactile 65% Keyboard" className="w-full h-full object-cover" />
              </Link>
              <div className="p-3 flex flex-col gap-1.5">
                <Link to="/mobile/product" className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Tactile Keyboard
                </Link>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  $195.00
                </span>
              </div>
            </article>
            <article data-cat="fashion" data-name="Weekend Leather Tote" className="mob-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
              <Link to="/mobile/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                <img src="/assets/generated/product-tote.jpg" alt="Weekend Leather Tote" className="w-full h-full object-cover" />
              </Link>
              <div className="p-3 flex flex-col gap-1.5">
                <Link to="/mobile/product" className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Leather Tote
                </Link>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  $260.00
                </span>
              </div>
            </article>
            <article data-cat="sports" data-name="Cast-Iron Kettlebell" className="mob-card bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full">
              <Link to="/mobile/product" className="aspect-square bg-light-surface-container-low overflow-hidden block">
                <img src="/assets/stitch-image-5.jpg" alt="Cast-Iron Kettlebell 16kg" className="w-full h-full object-cover" />
              </Link>
              <div className="p-3 flex flex-col gap-1.5">
                <Link to="/mobile/product" className="font-label text-label-md text-light-on-surface truncate" data-design-text-token="label-md">
                  Kettlebell 16kg
                </Link>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  $110.00
                </span>
              </div>
            </article>
          </div>
        </main>
        <nav aria-label="Bottom navigation" className="sticky bottom-0 z-30 bg-light-surface border-t border-light-outline-variant px-4 h-16 flex items-center justify-around">
          <Link to="/mobile" className="flex flex-col items-center gap-0.5 text-light-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              home
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Home
            </span>
          </Link>
          <Link to="/mobile/search" className="flex flex-col items-center gap-0.5 text-light-primary">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              search
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Search
            </span>
          </Link>
          <Link to="/mobile/bag" className="flex flex-col items-center gap-0.5 text-light-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              shopping_bag
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Bag
            </span>
          </Link>
          <Link to="/mobile/orders" className="flex flex-col items-center gap-0.5 text-light-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              person
            </span>
            <span className="font-label text-label-sm" data-design-text-token="label-sm">
              Orders
            </span>
          </Link>
        </nav>
      </div>
    </>
  )
}
