import { useEffect, useState } from 'react'
import { AdminShell } from '../../components/AdminShell'
import { useLockBodyScroll } from '../../lib/hooks'
import { asset } from '../../lib/asset'

type Category = {
  key: string
  name: string
  image: string
  products: number
  updated: string
  visible: boolean
  subcategories: { name: string; count: number }[]
}

const seedCategories: Category[] = [
  {
    key: 'fashion',
    name: 'Fashion & Clothing',
    image: asset('/assets/generated/category-fashion.jpg'),
    products: 148,
    updated: 'Updated 2d ago',
    visible: true,
    subcategories: [
      { name: 'Outerwear', count: 52 },
      { name: 'Knitwear', count: 48 },
      { name: 'Leather Goods', count: 48 },
    ],
  },
  {
    key: 'sports',
    name: 'Sports & Fitness',
    image: asset('/assets/generated/category-sports.jpg'),
    products: 94,
    updated: 'Updated 5d ago',
    visible: true,
    subcategories: [
      { name: 'Running', count: 36 },
      { name: 'Strength', count: 32 },
      { name: 'Recovery', count: 26 },
    ],
  },
  {
    key: 'electronics',
    name: 'Electronics & Gadgets',
    image: asset('/assets/generated/category-electronics.jpg'),
    products: 62,
    updated: 'Updated today',
    visible: true,
    subcategories: [
      { name: 'Audio', count: 24 },
      { name: 'Peripherals', count: 22 },
      { name: 'Wearables', count: 16 },
    ],
  },
]

const blankDraft = { key: '', name: '', visible: true }

export default function AdminCategories() {
  const [categories, setCategories] = useState(seedCategories)
  const [draft, setDraft] = useState<typeof blankDraft | null>(null)
  const [error, setError] = useState('')

  useLockBodyScroll(draft !== null)

  useEffect(() => {
    if (!draft) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDraft(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [draft])

  const toggleVisible = (key: string) =>
    setCategories((current) =>
      current.map((category) =>
        category.key === key ? { ...category, visible: !category.visible } : category,
      ),
    )

  const visibleCount = categories.filter((category) => category.visible).length

  function save(event: React.FormEvent) {
    event.preventDefault()
    if (!draft) return
    const name = draft.name.trim()
    if (!name) return
    if (draft.key) {
      setCategories((current) =>
        current.map((category) =>
          category.key === draft.key ? { ...category, name, visible: draft.visible } : category,
        ),
      )
    } else {
      if (categories.some((category) => category.name.toLowerCase() === name.toLowerCase())) {
        setError('A category with that name already exists.')
        return
      }
      setCategories((current) => [
        ...current,
        {
          key: `new-${Date.now()}`,
          name,
          image: asset('/assets/generated/category-fashion.jpg'),
          products: 0,
          updated: 'Created just now',
          visible: draft.visible,
          subcategories: [],
        },
      ])
    }
    setError('')
    setDraft(null)
  }

  return (
    <AdminShell
      title="Categories"
      breadcrumb="Catalog"
      subtitle={`${categories.length} top-level · 9 nested · ${visibleCount} visible`}
      actions={
        <button
          type="button"
          onClick={() => {
            setError('')
            setDraft(blankDraft)
          }}
          className="btn btn-md bg-ink text-on-ink hover:opacity-90"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add
          </span>
          New Category
        </button>
      }
    >
      <section className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <article key={category.key} className="surface flex h-full flex-col overflow-hidden">
            <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-container-low">
              <img src={category.image} alt={category.name} className="h-full w-full object-cover" />
              {!category.visible ? (
                <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 font-label text-label-sm text-white backdrop-blur">
                  Hidden from storefront
                </span>
              ) : null}
            </div>
            <div className="flex flex-1 flex-col gap-4 p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="truncate font-headline text-headline-sm text-light-on-surface">
                    {category.name}
                  </h2>
                  <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                    {category.products} products
                  </span>
                </div>
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={category.visible}
                    onChange={() => toggleVisible(category.key)}
                    className="h-4 w-4 rounded border-light-outline text-light-primary focus:ring-light-primary"
                  />
                  <span
                    className={`font-label text-label-sm ${
                      category.visible ? 'text-success' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {category.visible ? 'Visible' : 'Hidden'}
                  </span>
                </label>
              </div>
              <div className="flex flex-col gap-2 border-t border-light-outline-variant pt-3">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Nested Subcategories
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {category.subcategories.length > 0 ? (
                    category.subcategories.map((sub) => (
                      <span
                        key={sub.name}
                        className="rounded-full border border-light-outline-variant bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm text-light-on-surface"
                      >
                        {sub.name} ({sub.count})
                      </span>
                    ))
                  ) : (
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      No subcategories yet
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-light-outline-variant bg-light-surface-container-low px-5 py-3">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {category.updated}
              </span>
              <button
                type="button"
                onClick={() => {
                  setError('')
                  setDraft({ key: category.key, name: category.name, visible: category.visible })
                }}
                className="font-label text-label-sm text-light-primary transition-colors hover:text-light-primary-container"
              >
                Edit Category
              </button>
            </div>
          </article>
        ))}
      </section>

      {draft ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center">
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => setDraft(null)}
            className="absolute inset-0 animate-fade-in bg-ink/50 backdrop-blur-sm"
          />
          <form
            onSubmit={save}
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-dialog-title"
            className="relative w-full max-w-md animate-scale-in rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-float"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-label text-label-sm uppercase tracking-[0.12em] text-light-primary">
                  Catalog
                </p>
                <h2 id="category-dialog-title" className="font-headline text-headline-sm text-light-on-surface">
                  {draft.key ? 'Edit category' : 'New category'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="btn-icon h-8 w-8"
                aria-label="Close"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Category name</span>
                <input
                  required
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  className="field-square"
                  placeholder="e.g. Home & Living"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low p-3.5">
                <span>
                  <span className="block font-label text-label-md text-light-on-surface">
                    Visible on storefront
                  </span>
                  <span className="block font-body text-body-sm text-light-on-surface-variant">
                    Hidden categories stay in the catalog but drop out of navigation.
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={draft.visible}
                  onChange={(event) => setDraft({ ...draft, visible: event.target.checked })}
                  className="h-4 w-4 shrink-0 rounded border-light-outline text-light-primary focus:ring-light-primary"
                />
              </label>
              {error ? <p className="font-body text-body-sm text-light-error">{error}</p> : null}
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => setDraft(null)} className="btn-secondary btn-md">
                Cancel
              </button>
              <button type="submit" className="btn-primary btn-md">
                {draft.key ? 'Save changes' : 'Create category'}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </AdminShell>
  )
}
