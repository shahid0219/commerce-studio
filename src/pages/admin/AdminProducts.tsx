import { Link } from 'react-router-dom'

export default function AdminProducts() {
  return (
    <>
      <div className="min-h-screen flex">
        <aside className="w-64 shrink-0 bg-light-surface-container-low border-r border-light-outline-variant min-h-screen hidden lg:flex flex-col justify-between p-5">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-2 px-2">
              <Link to="/admin" className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    storefront
                  </span>
                </span>
                <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                  Commerce Studio
                </span>
              </Link>
            </div>
            <nav aria-label="Admin navigation" className="flex flex-col gap-1">
              <Link to="/admin" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  analytics
                </span>
                <span className="font-label text-label-md" data-design-text-token="label-md">
                  Sales Overview
                </span>
              </Link>
              <Link to="/admin" className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors duration-state-change ease-state-change">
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
              </Link>
              <Link to="/admin/products" className="flex items-center gap-3 px-3.5 py-2.5 rounded-full bg-light-primary text-light-on-primary">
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
                Products
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                 304 Active SKUs 
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" type="button" className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
                <span className="text-label-md" data-design-text-token="label-md">
                  Export Catalog
                </span>
              </button>
              <button id="open-add-product-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-ink text-on-ink font-label hover:opacity-90 transition-opacity duration-state-change ease-state-change shrink-0">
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
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex-1 min-w-[220px] max-w-sm">
                  <span className="sr-only font-label text-label-md" data-design-text-token="label-md">
                    Search products
                  </span>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">
                      search
                    </span>
                    <input id="product-search" type="search" placeholder="Search by product name or SKU..." className="w-full pl-10 pr-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
                  </div>
                </label>
                <select id="category-filter" aria-label="Filter by category" className="px-3.5 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
                  <option value="all">
                    All Categories
                  </option>
                  <option value="Fashion &amp; Clothing">
                    Fashion &amp; Clothing
                  </option>
                  <option value="Sports &amp; Fitness">
                    Sports &amp; Fitness
                  </option>
                  <option value="Electronics &amp; Gadgets">
                    Electronics &amp; Gadgets
                  </option>
                </select>
              </div>
              <div id="bulk-bar" className="hidden items-center gap-3">
                <span id="bulk-count" className="font-label text-label-md text-light-primary" data-design-text-token="label-md">
                  0 selected
                </span>
                <button type="button" className="px-3.5 py-1.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm">
                  <span data-design-text-token="label-sm">
                    Archive Selected
                  </span>
                </button>
              </div>
            </section>
            <section className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                    <th scope="col" className="px-5 py-3 w-10">
                      <input id="select-all-products" type="checkbox" aria-label="Select all products" className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
                    </th>
                    <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                      <span data-design-text-token="label-md">
                        Product
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                      <span data-design-text-token="label-md">
                        SKU
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                      <span data-design-text-token="label-md">
                        Category
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                      <span data-design-text-token="label-md">
                        Stock Status
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant text-right">
                      <span data-design-text-token="label-md">
                        Price
                      </span>
                    </th>
                    <th scope="col" className="px-5 py-3 font-label text-label-md text-light-on-surface-variant text-right">
                      <span data-design-text-token="label-md">
                        Actions
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  <tr className="product-row hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change" data-name="Merino Wool Overshirt" data-sku="CS-FSH-042" data-cat="Fashion &amp; Clothing">
                    <td className="px-5 py-3.5">
                      <input type="checkbox" className="row-check rounded border-light-outline text-light-primary focus:ring-light-primary" aria-label="Select Merino Wool Overshirt" />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img src="/assets/generated/product-overshirt.jpg" alt="Merino Wool Overshirt" className="w-10 h-10 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
                        <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                          Merino Wool Overshirt
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      <span data-design-text-token="mono-sm">
                        CS-FSH-042
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                      <span data-design-text-token="body-md">
                        Fashion &amp; Clothing
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                        In Stock (42)
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                      <span data-design-text-token="mono-md">
                        $215.00
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button type="button" aria-label="Edit Merino Wool Overshirt" className="p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            edit
                          </span>
                        </button>
                        <button type="button" aria-label="Delete Merino Wool Overshirt" className="delete-row-btn p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="product-row hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change" data-name="Tempo Carbon Runner" data-sku="CS-SPT-108" data-cat="Sports &amp; Fitness">
                    <td className="px-5 py-3.5">
                      <input type="checkbox" className="row-check rounded border-light-outline text-light-primary focus:ring-light-primary" aria-label="Select Tempo Carbon Runner" />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img src="/assets/generated/product-runner.jpg" alt="Tempo Carbon Runner" className="w-10 h-10 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
                        <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                          Tempo Carbon Runner
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      <span data-design-text-token="mono-sm">
                        CS-SPT-108
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                      <span data-design-text-token="body-md">
                        Sports &amp; Fitness
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm" data-design-text-token="label-sm">
                        Low Stock (5)
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                      <span data-design-text-token="mono-md">
                        $178.00
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button type="button" aria-label="Edit Tempo Carbon Runner" className="p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            edit
                          </span>
                        </button>
                        <button type="button" aria-label="Delete Tempo Carbon Runner" className="delete-row-btn p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="product-row hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change" data-name="Studio ANC Headphones" data-sku="CS-ELC-214" data-cat="Electronics &amp; Gadgets">
                    <td className="px-5 py-3.5">
                      <input type="checkbox" className="row-check rounded border-light-outline text-light-primary focus:ring-light-primary" aria-label="Select Studio ANC Headphones" />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img src="/assets/stitch-image-1.jpg" alt="Studio ANC Headphones" className="w-10 h-10 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
                        <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                          Studio ANC Headphones
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      <span data-design-text-token="mono-sm">
                        CS-ELC-214
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                      <span data-design-text-token="body-md">
                        Electronics &amp; Gadgets
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                        In Stock (68)
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                      <span data-design-text-token="mono-md">
                        $289.00
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button type="button" aria-label="Edit Studio ANC Headphones" className="p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            edit
                          </span>
                        </button>
                        <button type="button" aria-label="Delete Studio ANC Headphones" className="delete-row-btn p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="product-row hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change" data-name="Tactile 65% Keyboard" data-sku="CS-ELC-309" data-cat="Electronics &amp; Gadgets">
                    <td className="px-5 py-3.5">
                      <input type="checkbox" className="row-check rounded border-light-outline text-light-primary focus:ring-light-primary" aria-label="Select Tactile 65% Keyboard" />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img src="/assets/stitch-image-4.jpg" alt="Tactile 65% Keyboard" className="w-10 h-10 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
                        <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                          Tactile 65% Keyboard
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      <span data-design-text-token="mono-sm">
                        CS-ELC-309
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                      <span data-design-text-token="body-md">
                        Electronics &amp; Gadgets
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm" data-design-text-token="label-sm">
                        In Stock (29)
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                      <span data-design-text-token="mono-md">
                        $195.00
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button type="button" aria-label="Edit Tactile 65% Keyboard" className="p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            edit
                          </span>
                        </button>
                        <button type="button" aria-label="Delete Tactile 65% Keyboard" className="delete-row-btn p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="product-row hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change" data-name="Weekend Leather Tote" data-sku="CS-FSH-087" data-cat="Fashion &amp; Clothing">
                    <td className="px-5 py-3.5">
                      <input type="checkbox" className="row-check rounded border-light-outline text-light-primary focus:ring-light-primary" aria-label="Select Weekend Leather Tote" />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img src="/assets/generated/product-tote.jpg" alt="Weekend Leather Tote" className="w-10 h-10 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
                        <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                          Weekend Leather Tote
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      <span data-design-text-token="mono-sm">
                        CS-FSH-087
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-body text-body-md text-light-on-surface-variant">
                      <span data-design-text-token="body-md">
                        Fashion &amp; Clothing
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-label text-label-sm" data-design-text-token="label-sm">
                        Low Stock (7)
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                      <span data-design-text-token="mono-md">
                        $260.00
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button type="button" aria-label="Edit Weekend Leather Tote" className="p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            edit
                          </span>
                        </button>
                        <button type="button" aria-label="Delete Weekend Leather Tote" className="delete-row-btn p-1.5 rounded-full text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container">
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>
          </main>
        </div>
      </div>
      <div id="add-product-modal" className="hidden fixed inset-0 z-50 bg-ink/50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="add-product-title">
        <div className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <h2 id="add-product-title" className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
              Add New Product
            </h2>
            <button id="close-modal-btn" type="button" aria-label="Close modal" className="p-1.5 rounded-full hover:bg-light-surface-container-low">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                Product name
              </span>
              <input type="text" placeholder="e.g. Alpine Merino Beanie" className="w-full px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-body-md" />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                SKU
              </span>
              <input type="text" placeholder="CS-FSH-112" className="w-full px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md" />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                Price (USD)
              </span>
              <input type="number" placeholder="68.00" className="w-full px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-md" />
            </label>
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button id="cancel-modal-btn" type="button" className="px-5 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface">
              <span data-design-text-token="label-md">
                Cancel
              </span>
            </button>
            <button id="save-modal-btn" type="button" className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md">
              <span data-design-text-token="label-md">
                Create Product
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
