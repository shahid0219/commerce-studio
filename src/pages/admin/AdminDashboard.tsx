import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <>
      <div className="min-h-screen flex">
        <aside className="w-64 shrink-0 bg-light-surface-container-low border-r border-light-outline-variant min-h-screen hidden lg:flex flex-col justify-between p-5">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-2 px-2">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    storefront
                  </span>
                </span>
                <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Commerce Studio
                </span>
              </div>
            </div>
            <nav aria-label="Admin navigation" className="flex flex-col gap-1">
              <Link to="/admin" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full bg-light-primary text-light-on-primary">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  analytics
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Sales Overview
                </span>
              </Link>
              <a href="#recent-orders" className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    receipt_long
                  </span>
                  <span className="font-label text-label-md" data-design-text-token="label-md">
                    Orders
                  </span>
                </span>
                <span className="font-mono text-mono-sm bg-light-surface-container-high text-light-on-surface px-2 py-0.5 rounded-full tabular-nums" data-design-text-token="mono-sm">
                  18
                </span>
              </a>
              <Link to="/admin/products" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  inventory_2
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Products
                </span>
              </Link>
              <Link to="/admin/inventory" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  warehouse
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Inventory
                </span>
              </Link>
              <Link to="/admin/customers" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  group
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Customers
                </span>
              </Link>
              <Link to="/admin/categories" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  category
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Categories
                </span>
              </Link>
              <Link to="/admin/discounts" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  sell
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Discounts &amp; Coupons
                </span>
              </Link>
            </nav>
            <div className="pt-4 border-t border-light-outline-variant">
              <p className="px-3.5 mb-2 font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                Storefront
              </p>
              <Link to="/studio" className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change ease-state-change">
                <span className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                    palette
                  </span>
                  <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                    Customization Studio
                  </span>
                </span>
                <span className="material-symbols-outlined text-[16px] text-light-on-surface-variant" aria-hidden="true">
                  open_in_new
                </span>
              </Link>
            </div>
          </div>
          <div className="pt-4 border-t border-light-outline-variant flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-ink text-on-ink flex items-center justify-center font-label text-label-md" data-design-text-token="label-md">
              ML
            </div>
            <div className="min-w-0">
              <p className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                Maya Lin
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                Flagship Merchant
              </p>
            </div>
          </div>
        </aside>
        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                Sales Overview
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-success"></span>
                 Storefront Live 
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <select aria-label="Analytics timeframe" className="hidden sm:block px-3.5 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
                <option>
                  Last 30 days
                </option>
                <option>
                  Last 7 days
                </option>
                <option>
                  Quarter to date
                </option>
              </select>
              <button data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" type="button" className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
                <span className="text-label-md" data-design-text-token="label-md">
                  Export Orders CSV
                </span>
              </button>
              <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-ink text-on-ink font-label hover:opacity-90 transition-opacity duration-state-change ease-state-change shrink-0">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  add
                </span>
                <span className="text-label-md" data-design-text-token="label-md">
                  Add Product
                </span>
              </button>
            </div>
          </header>
          <main className="flex-1 p-page-margin max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
            <section aria-label="Revenue and order statistics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-3 h-full">
                <header className="flex items-center justify-between gap-2">
                  <h2 className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">
                    Gross Revenue
                  </h2>
                  <span className="font-mono text-mono-sm text-on-success-container bg-success-container px-2.5 py-0.5 rounded-full tabular-nums" data-design-text-token="mono-sm">
                    +14.2%
                  </span>
                </header>
                <div>
                  <p className="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">
                    $128,450.00
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    vs. $112,480.00 prior period
                  </p>
                </div>
              </article>
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-3 h-full">
                <header className="flex items-center justify-between gap-2">
                  <h2 className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">
                    Total Orders
                  </h2>
                  <span className="font-mono text-mono-sm text-on-success-container bg-success-container px-2.5 py-0.5 rounded-full tabular-nums" data-design-text-token="mono-sm">
                    +8.6%
                  </span>
                </header>
                <div>
                  <p className="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">
                    1,482
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    18 awaiting fulfillment
                  </p>
                </div>
              </article>
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-3 h-full">
                <header className="flex items-center justify-between gap-2">
                  <h2 className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">
                    Avg. Order Value
                  </h2>
                  <span className="font-mono text-mono-sm text-on-success-container bg-success-container px-2.5 py-0.5 rounded-full tabular-nums" data-design-text-token="mono-sm">
                    +5.1%
                  </span>
                </header>
                <div>
                  <p className="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">
                    $86.67
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    2.3 items per checkout
                  </p>
                </div>
              </article>
              <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-3 h-full">
                <header className="flex items-center justify-between gap-2">
                  <h2 className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">
                    Inventory Health
                  </h2>
                  <span className="font-mono text-mono-sm text-on-warning-container bg-warning-container px-2.5 py-0.5 rounded-full tabular-nums" data-design-text-token="mono-sm">
                    4 low
                  </span>
                </header>
                <div>
                  <p className="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">
                    96.4%
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    304 active SKUs in stock
                  </p>
                </div>
              </article>
            </section>
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <article className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                      Revenue Trajectory
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      Daily net sales across all store categories
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-light-primary"></span>
                       Net Sales 
                    </span>
                  </div>
                </div>
                <div className="w-full">
                  <svg viewBox="0 0 680 210" className="w-full h-52 overflow-visible" role="img" aria-label="Daily net revenue chart over 12 periods">
                    <line x1="0" y1="30" x2="680" y2="30" stroke="#DDC1B3" strokeDasharray="3 3" strokeWidth="1"></line>
                    <line x1="0" y1="85" x2="680" y2="85" stroke="#DDC1B3" strokeDasharray="3 3" strokeWidth="1"></line>
                    <line x1="0" y1="140" x2="680" y2="140" stroke="#DDC1B3" strokeDasharray="3 3" strokeWidth="1"></line>
                    <line x1="0" y1="185" x2="680" y2="185" stroke="#DDC1B3" strokeWidth="1"></line>
                    <rect x="18" y="105" width="32" height="80" rx="6" fill="#FADDCE"></rect>
                    <rect x="74" y="88" width="32" height="97" rx="6" fill="#FADDCE"></rect>
                    <rect x="130" y="96" width="32" height="89" rx="6" fill="#FADDCE"></rect>
                    <rect x="186" y="70" width="32" height="115" rx="6" fill="#FADDCE"></rect>
                    <rect x="242" y="62" width="32" height="123" rx="6" fill="#FADDCE"></rect>
                    <rect x="298" y="78" width="32" height="107" rx="6" fill="#FADDCE"></rect>
                    <rect x="354" y="54" width="32" height="131" rx="6" fill="#FADDCE"></rect>
                    <rect x="410" y="46" width="32" height="139" rx="6" fill="#FADDCE"></rect>
                    <rect x="466" y="60" width="32" height="125" rx="6" fill="#FADDCE"></rect>
                    <rect x="522" y="38" width="32" height="147" rx="6" fill="#B45309"></rect>
                    <rect x="578" y="44" width="32" height="141" rx="6" fill="#B45309"></rect>
                    <rect x="634" y="24" width="32" height="161" rx="6" fill="#903F00"></rect>
                  </svg>
                  <div className="flex items-center justify-between pt-2 font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                    <span>
                      Nov 04
                    </span>
                    <span>
                      Nov 12
                    </span>
                    <span>
                      Nov 20
                    </span>
                    <span>
                      Nov 28
                    </span>
                    <span>
                      Dec 04
                    </span>
                  </div>
                </div>
              </article>
              <article className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5">
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                    Sales by Category
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    Share of gross revenue
                  </p>
                </div>
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Fashion &amp; Clothing
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                        $54,120
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-light-surface-container">
                      <div className="h-2.5 rounded-full bg-light-primary w-[42%]"></div>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      42% · 624 orders
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Electronics &amp; Gadgets
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                        $44,950
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-light-surface-container">
                      <div className="h-2.5 rounded-full bg-ink w-[35%]"></div>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      35% · 418 orders
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                        Sports &amp; Fitness
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums" data-design-text-token="mono-md">
                        $29,380
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-light-surface-container">
                      <div className="h-2.5 rounded-full bg-light-secondary w-[23%]"></div>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                      23% · 440 orders
                    </span>
                  </div>
                </div>
                <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                    Active promo: AUTUMN15
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums" data-design-text-token="mono-sm">
                    214 uses
                  </span>
                </div>
              </article>
            </section>
            <section id="recent-orders" className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                  Recent Orders
                </h2>
                <Link to="/admin#recent-orders" className="font-label text-label-md text-light-primary hover:underline" data-design-text-token="label-md">
                  View all 1,482 orders
                </Link>
              </div>
              <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Order
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Customer
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Category
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Date
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                        <span data-design-text-token="label-md">
                          Status
                        </span>
                      </th>
                      <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant text-right">
                        <span data-design-text-token="label-md">
                          Total
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    <tr className="hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface tabular-nums">
                        <span data-design-text-token="mono-md">
                          #CS-4921
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface">
                        <span data-design-text-token="body-md">
                          Elena Rostova
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Electronics &amp; Gadgets
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          Dec 04, 12:14
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                          Fulfilled
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          $289.00
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface tabular-nums">
                        <span data-design-text-token="mono-md">
                          #CS-4920
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface">
                        <span data-design-text-token="body-md">
                          Marcus Vance
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Sports &amp; Fitness
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          Dec 04, 11:42
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm" data-design-text-token="label-sm">
                          Pending
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          $523.00
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface tabular-nums">
                        <span data-design-text-token="mono-md">
                          #CS-4919
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface">
                        <span data-design-text-token="body-md">
                          Sora Takahashi
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Fashion &amp; Clothing
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          Dec 04, 10:08
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                          Fulfilled
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          $215.00
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface tabular-nums">
                        <span data-design-text-token="mono-md">
                          #CS-4918
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface">
                        <span data-design-text-token="body-md">
                          Devon Brooks
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Sports &amp; Fitness
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          Dec 03, 18:55
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                          Fulfilled
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          $178.00
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface tabular-nums">
                        <span data-design-text-token="mono-md">
                          #CS-4917
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface">
                        <span data-design-text-token="body-md">
                          Claire Moreau
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                        <span data-design-text-token="body-md">
                          Fashion &amp; Clothing
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        <span data-design-text-token="mono-sm">
                          Dec 03, 16:29
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm" data-design-text-token="label-sm">
                          Low Stock
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                        <span data-design-text-token="mono-md">
                          $430.00
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  )
}
