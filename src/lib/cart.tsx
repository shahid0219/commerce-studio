import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { asset } from './asset'

export type CartLine = {
  id: string
  /** Catalog id, kept alongside variant ids so product links stay valid. */
  productId?: string
  name: string
  category: string
  price: number
  image: string
  qty: number
  size?: string
  meta?: string
}

const STORAGE_KEY = 'commerce-studio.cart.v1'

/** The bag composition shown in the Stitch shopping bag screen. */
export const seedCart: CartLine[] = [
  {
    id: 'merino-overshirt',
    name: 'Merino Wool Overshirt',
    category: 'Fashion & Clothing',
    price: 4999,
    image: asset('/assets/generated/product-overshirt.jpg'),
    qty: 1,
    size: 'M',
    meta: 'Ochre / M',
  },
  {
    id: 'studio-anc',
    name: 'Studio ANC Headphones',
    category: 'Electronics & Gadgets',
    price: 6999,
    image: asset('/assets/stitch-image-1.jpg'),
    qty: 1,
    meta: 'Bronze',
  },
  {
    id: 'tempo-runner',
    name: 'Tempo Carbon Runner',
    category: 'Sports & Fitness',
    price: 3999,
    image: asset('/assets/generated/product-runner.jpg'),
    qty: 1,
    size: '42',
    meta: 'Terracotta / 42',
  },
]

type CartValue = {
  lines: CartLine[]
  count: number
  subtotal: number
  add: (item: Omit<CartLine, 'qty'>, qty?: number) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
  lastAdded: string | null
}

const CartContext = createContext<CartValue | null>(null)

function readCart(): CartLine[] {
  if (typeof window === 'undefined') return seedCart
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return seedCart
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return seedCart
    return parsed.filter(
      (line): line is CartLine =>
        !!line && typeof line === 'object' && 'id' in line && 'price' in line && 'qty' in line,
    )
  } catch {
    return seedCart
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(readCart)
  const [lastAdded, setLastAdded] = useState<string | null>(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* storage disabled — cart still works for the session */
    }
  }, [lines])

  useEffect(() => {
    if (!lastAdded) return
    const timer = window.setTimeout(() => setLastAdded(null), 1800)
    return () => window.clearTimeout(timer)
  }, [lastAdded])

  const add = useCallback((item: Omit<CartLine, 'qty'>, qty = 1) => {
    setLines((current) => {
      const key = `${item.id}:${item.size ?? ''}`
      const existing = current.find((line) => `${line.id}:${line.size ?? ''}` === key)
      if (existing) {
        return current.map((line) =>
          `${line.id}:${line.size ?? ''}` === key
            ? { ...line, qty: Math.min(line.qty + qty, 99) }
            : line,
        )
      }
      return [...current, { ...item, qty }]
    })
    setLastAdded(item.id)
  }, [])

  const remove = useCallback((id: string) => {
    setLines((current) => current.filter((line) => line.id !== id))
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((current) =>
      qty <= 0
        ? current.filter((line) => line.id !== id)
        : current.map((line) => (line.id === id ? { ...line, qty: Math.min(qty, 99) } : line)),
    )
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const value = useMemo<CartValue>(() => {
    const count = lines.reduce((total, line) => total + line.qty, 0)
    const subtotal = lines.reduce((total, line) => total + line.qty * line.price, 0)
    return { lines, count, subtotal, add, remove, setQty, clear, lastAdded }
  }, [lines, add, remove, setQty, clear, lastAdded])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartValue {
  const value = useContext(CartContext)
  if (!value) throw new Error('useCart must be used inside <CartProvider>')
  return value
}
