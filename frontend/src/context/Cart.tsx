import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Items = Record<string, number> // id del producto -> cantidad

interface CartValue {
  items: Items
  count: number
  add: (id: string, quantity: number, stock: number) => void
  setQuantity: (id: string, quantity: number) => void // 0 quita el producto
  clear: () => void
}

const CartContext = createContext<CartValue | null>(null)
const KEY = 'mellowpop-cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Items>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? '{}')
    } catch {
      return {}
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      // sin almacenamiento: el carrito vive solo en memoria
    }
  }, [items])

  const add = (id: string, quantity: number, stock: number) =>
    setItems((prev) => ({ ...prev, [id]: Math.min((prev[id] ?? 0) + quantity, stock) }))

  const setQuantity = (id: string, quantity: number) =>
    setItems((prev) => {
      const next = { ...prev, [id]: quantity }
      if (quantity <= 0) delete next[id]
      return next
    })

  const clear = () => setItems({})

  const count = Object.values(items).reduce((a, b) => a + b, 0)

  return <CartContext.Provider value={{ items, count, add, setQuantity, clear }}>{children}</CartContext.Provider>
}

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart necesita CartProvider')
  return cart
}
