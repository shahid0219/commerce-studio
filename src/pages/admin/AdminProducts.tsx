import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminShell } from '../../components/AdminShell'
import { products } from '../../lib/catalog'
import { formatPrice, useLockBodyScroll } from '../../lib/hooks'
import { asset } from '../../lib/asset'

type Row = {
  id: string
  name: string
  sku: string
  category: string
  price: number
  stock: number
  image: string
  meta: string
}

const seedRows: Row[] = products.map((product, index) => ({
  id: product.id,
  name: product.name,
  sku: `CS-${product.categoryKey.slice(0, 2).toUpperCase()}-${102 + index * 17}`,
  category: product.category,
  price: product.price,
  stock: [42, 8, 24, 16, 6, 31, 12][index] ?? 20,
  image: product.image,
  meta: product.meta ?? 'Standard',
}))

const categoryOptions = ['All Categories', 'Fashion & Clothing', 'Sports & Fitness', 'Electronics & Gadgets']
const statusFilters = ['All', 'Active', 'Low stock'] as const
type StatusFilter = (typeof statusFilters)[number]

function statusOf(row: Row) {
  if (row.stock === 0) return { label: 'Out of stock', tone: 'bg-light-error-container text-light-on-error-container' }
  if (row.stock <= 10) return { label: 'Low stock', tone: 'bg-warning-container text-on-warning-container' }
  return { label: 'Active', tone: 'bg-success-container text-on-success-container' }
}

const emptyDraft = {
  name: '',
  sku: '',
  category: categoryOptions[1],
  price: '',
  stock: '',
  image: asset('/assets/generated/product-tote.jpg'),
}

export default function AdminProducts() {
  const [rows, setRows] = useState<Row[]>(seedRows)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(categoryOptions[0])
  const [status, setStatus] = useState<StatusFilter>('All')
  const [selected, setSelected] = useState<string[]>([])
  const [editing, setEditing] = useState<Row | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [draft, setDraft] = useState(emptyDraft)
  const [notice, setNotice] = useState('')

  useLockBodyScroll(dialogOpen)

  useEffect(() => {
    if (!dialogOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDialogOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dialogOpen])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return rows.filter((row) => {
      const matchesTerm =
        !term || row.name.toLowerCase().includes(term) || row.sku.toLowerCase().includes(term)
      const matchesCategory = category === categoryOptions[0] || row.category === category
      const matchesStatus = status === 'All' || statusOf(row).label === status
      return matchesTerm && matchesCategory && matchesStatus
    })
  }, [rows, query, category, status])

  const allSelected = filtered.length > 0 && filtered.every((row) => selected.includes(row.id))

  function toggleRow(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    )
  }

  function toggleAll() {
    setSelected(allSelected ? [] : filtered.map((row) => row.id))
  }

  function archiveSelected() {
    const count = selected.length
    setRows((current) => current.filter((row) => !selected.includes(row.id)))
    setSelected([])
    setNotice(`${count} ${count === 1 ? 'product' : 'products'} archived`)
  }

  function openCreate() {
    setEditing(null)
    setDraft(emptyDraft)
    setDialogOpen(true)
  }

  function openEdit(row: Row) {
    setEditing(row)
    setDraft({
      name: row.name,
      sku: row.sku,
      category: row.category,
      price: String(row.price),
      stock: String(row.stock),
      image: row.image,
    })
    setDialogOpen(true)
  }

  function saveDraft(event: React.FormEvent) {
    event.preventDefault()
    const price = Number(draft.price) || 0
    const stock = Number(draft.stock) || 0
    if (editing) {
      setRows((current) =>
        current.map((row) =>
          row.id === editing.id
            ? { ...row, name: draft.name, sku: draft.sku, category: draft.category, price, stock }
            : row,
        ),
      )
      setNotice(`${draft.name} updated`)
    } else {
      setRows((current) => [
        {
          id: `new-${Date.now()}`,
          name: draft.name,
          sku: draft.sku || `CS-NEW-${current.length + 1}`,
          category: draft.category,
          price,
          stock,
          image: draft.image,
          meta: 'New arrival',
        },
        ...current,
      ])
      setNotice(`${draft.name} added to catalog`)
    }
    setDialogOpen(false)
  }

  function exportCatalog() {
    const header = 'Name,SKU,Category,Price,Stock'
    const lines = rows.map((row) => [row.name, row.sku, row.category, row.price, row.stock].join(','))
    const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'commerce-studio-catalog.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <AdminShell
      title="Products"
      breadcrumb="Catalog"
      subtitle="7 featured SKUs · 304 in the full catalog"
      actions={
        <>
          <button type="button" onClick={exportCatalog} className="btn-secondary btn-md hidden md:inline-flex">
            Export Catalog
          </button>
          <button type="button" onClick={openCreate} className="btn btn-md bg-ink text-on-ink hover:opacity-90">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            Add Product
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        {notice ? (
          <div className="flex animate-fade-in items-center justify-between gap-3 rounded-DEFAULT border border-success/30 bg-success-container px-4 py-3">
            <p className="font-body text-body-sm text-on-success-container">{notice}</p>
            <button
              type="button"
              onClick={() => setNotice('')}
              className="font-label text-label-sm text-on-success-container underline"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        <section className="surface flex flex-col justify-between gap-4 p-4 md:flex-row md:items-center">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <label className="min-w-[220px] max-w-sm flex-1">
              <span className="sr-only">Search products</span>
              <span className="relative flex items-center">
                <span className="material-symbols-outlined pointer-events-none absolute left-3.5 text-[18px] text-light-on-surface-variant" aria-hidden="true">
                  search
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by product name or SKU…"
                  className="field pl-10"
                />
              </span>
            </label>
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="select-field"
            >
              {categoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low p-1">
              {statusFilters.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setStatus(option)}
                  aria-pressed={status === option}
                  className={`rounded-full px-3 py-1.5 font-label text-label-sm transition-colors duration-200 ${
                    status === option
                      ? 'bg-light-surface-container-lowest text-light-on-surface shadow-soft'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {selected.length > 0 ? (
            <div className="flex animate-fade-in items-center gap-3">
              <span className="font-label text-label-md text-light-primary">
                {selected.length} selected
              </span>
              <button
                type="button"
                onClick={archiveSelected}
                className="rounded-full bg-light-error-container px-3.5 py-1.5 font-label text-label-sm text-light-on-error-container transition-colors hover:brightness-95"
              >
                Archive Selected
              </button>
            </div>
          ) : null}
        </section>

        <section className="table-shell overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-light-surface-container-low">
                <th scope="col" className="table-head-cell w-10">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    aria-label="Select all products"
                    className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                  />
                </th>
                <th scope="col" className="table-head-cell">Product</th>
                <th scope="col" className="table-head-cell">SKU</th>
                <th scope="col" className="table-head-cell">Category</th>
                <th scope="col" className="table-head-cell">Price</th>
                <th scope="col" className="table-head-cell">Stock</th>
                <th scope="col" className="table-head-cell">Status</th>
                <th scope="col" className="table-head-cell text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => {
                const state = statusOf(row)
                const checked = selected.includes(row.id)
                return (
                  <tr key={row.id} className={`table-row ${checked ? 'bg-light-surface-container-low/70' : ''}`}>
                    <td className="table-cell">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleRow(row.id)}
                        aria-label={`Select ${row.name}`}
                        className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                      />
                    </td>
                    <td className="table-cell">
                      <span className="flex items-center gap-3">
                        <img
                          src={row.image}
                          alt=""
                          className="h-8 w-8 rounded-DEFAULT border border-light-outline-variant object-cover"
                        />
                        <span>
                          <span className="block font-label text-label-md text-light-on-surface">{row.name}</span>
                          <span className="block font-body text-body-sm text-light-on-surface-variant">{row.meta}</span>
                        </span>
                      </span>
                    </td>
                    <td className="table-cell font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                      {row.sku}
                    </td>
                    <td className="table-cell text-light-on-surface-variant">{row.category}</td>
                    <td className="table-cell font-mono tabular-nums">{formatPrice(row.price)}</td>
                    <td className="table-cell">
                      <span className="flex items-center gap-2">
                        <span className="h-1.5 w-14 overflow-hidden rounded-full bg-light-surface-container-high">
                          <span
                            className={`block h-full rounded-full ${row.stock <= 10 ? 'bg-warning' : 'bg-success'}`}
                            style={{ width: `${Math.min((row.stock / 50) * 100, 100)}%` }}
                          />
                        </span>
                        <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                          {row.stock}
                        </span>
                      </span>
                    </td>
                    <td className="table-cell">
                      <span className={`badge ${state.tone}`}>{state.label}</span>
                    </td>
                    <td className="table-cell text-right">
                      <button
                        type="button"
                        onClick={() => openEdit(row)}
                        className="btn-icon ml-auto h-8 w-8"
                        aria-label={`Edit ${row.name}`}
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          edit
                        </span>
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
              <span className="material-symbols-outlined text-[28px] text-light-primary" aria-hidden="true">
                search_off
              </span>
              <p className="font-headline text-headline-sm text-light-on-surface">No products match</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Try a different search term or clear the filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCategory(categoryOptions[0])
                  setStatus('All')
                }}
                className="btn-secondary btn-sm"
              >
                Clear filters
              </button>
            </div>
          ) : null}
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 font-body text-body-sm text-light-on-surface-variant">
          <span>
            Showing {filtered.length} of {rows.length} featured SKUs
            <span className="text-light-on-surface-variant/60"> · 304 total in catalog</span>
          </span>
          <Link to="/search" className="link-underline font-label text-label-md">
            View storefront catalog
          </Link>
        </div>
      </div>

      {dialogOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center">
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => setDialogOpen(false)}
            className="absolute inset-0 animate-fade-in bg-ink/50 backdrop-blur-sm"
          />
          <form
            onSubmit={saveDraft}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-dialog-title"
            className="relative w-full max-w-lg animate-scale-in rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 shadow-float">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-label-sm uppercase tracking-[0.12em] text-light-primary">
                  Catalog
                </p>
                <h2 id="product-dialog-title" className="font-headline text-headline-sm text-light-on-surface">
                  {editing ? 'Edit product' : 'Add product'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                className="btn-icon h-8 w-8"
                aria-label="Close"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-label-md">Product name</span>
                <input
                  required
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  className="field-square"
                  placeholder="e.g. Merino Wool Overshirt"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md">SKU</span>
                <input
                  value={draft.sku}
                  onChange={(event) => setDraft({ ...draft, sku: event.target.value })}
                  className="field-square font-mono"
                  placeholder="CS-FS-104"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md">Category</span>
                <select
                  value={draft.category}
                  onChange={(event) => setDraft({ ...draft, category: event.target.value })}
                  className="select-field w-full"
                >
                  {categoryOptions.slice(1).map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md">Price (₹)</span>
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={draft.price}
                  onChange={(event) => setDraft({ ...draft, price: event.target.value })}
                  className="field-square font-mono"
                  placeholder="4999"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md">Stock on hand</span>
                <input
                  required
                  type="number"
                  min="0"
                  value={draft.stock}
                  onChange={(event) => setDraft({ ...draft, stock: event.target.value })}
                  className="field-square font-mono"
                  placeholder="24"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setDialogOpen(false)} className="btn-secondary btn-md">
                Cancel
              </button>
              <button type="submit" className="btn-primary btn-md">
                {editing ? 'Save changes' : 'Create product'}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </AdminShell>
  )
}
