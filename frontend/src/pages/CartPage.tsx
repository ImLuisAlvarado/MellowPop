import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import ComicPanel from '../components/ComicPanel'
import { useCart } from '../context/Cart'
import { API_URL, mockProducts, type Product } from '../data/products'
import BackButton from '../components/BackButton'

const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' })
const field = 'w-full border-4 border-brand-black rounded-md px-3 py-2 bg-white text-black font-body'
const button = 'font-display text-xl bg-brand-yellow text-black border-4 border-brand-black rounded-md px-5 py-2 disabled:opacity-50'

export default function CartPage() {
  const { items, setQuantity, clear } = useCart()
  const [products, setProducts] = useState<Product[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [step, setStep] = useState<'cart' | 'payment' | 'processing' | 'done'>('cart')
  const [error, setError] = useState('')
  const [receipt, setReceipt] = useState({ order: '', total: 0 })

  useEffect(() => {
    if (!API_URL) return setProducts(mockProducts)
    fetch(`${API_URL}/api/products`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setProducts)
      .catch(() => setFailed(true))
  }, [])

  const lines = (products ?? [])
    .filter((p) => items[p.id] && p.stock > 0 && p.isActive !== false)
    .map((p) => ({ product: p, quantity: Math.min(items[p.id], p.stock) }))
  const total = lines.reduce((sum, l) => sum + Number(l.product.price) * l.quantity, 0)

  // Simulación: no se envían ni se guardan datos de tarjeta.
  const pay = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const card = String(form.get('card')).replace(/\s/g, '')
    setError('')
    setStep('processing')
    setTimeout(async () => {
      if (card === '4242424242424242') {
        try {
          let result = { order: `MP-${Date.now().toString().slice(-6)}`, total }
          if (API_URL) {
            // La tarjeta no se envía: solo contacto y productos
            const res = await fetch(`${API_URL}/api/orders`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                name: form.get('name'),
                email: form.get('email'),
                items: Object.fromEntries(lines.map((l) => [l.product.id, l.quantity])),
              }),
            })
            const data = await res.json()
            if (!res.ok) throw new Error(data.error)
            result = data
          }
          setReceipt(result)
          clear()
          setStep('done')
        } catch (err) {
          setError((err as Error).message)
          setStep('payment')
        }
      } else {
        setError('Pago rechazado. Usa la tarjeta de prueba 4242 4242 4242 4242.')
        setStep('payment')
      }
    }, 1800)
  }

  const message = failed
    ? 'No se pudo cargar el carrito. Recarga la página.'
    : !products
      ? 'Cargando carrito…'
      : step !== 'done' && lines.length === 0
        ? 'Tu carrito está vacío.'
        : ''

  return (
    <div className="min-h-screen bg-[#27272A]">
      <section className="max-w-3xl mx-auto px-6 pt-10 pb-32">
        {step !== 'processing' && step !== 'done' && (
        <BackButton onClick={step === 'payment' ? () => setStep('cart') : undefined} />
        )}
        <h1 className="font-display text-5xl text-brand-yellow tracking-wide mb-8">
          {step === 'cart' ? 'Tu carrito' : step === 'done' ? 'Compra simulada' : 'Pago'}
        </h1>

        {message ? (
          <div className="font-body text-white">
            <p className="mb-3">{message}</p>
            <Link to="/catalogo" className="text-brand-yellow underline">Ir al catálogo</Link>
          </div>
        ) : (
          <ComicPanel tone="light" className="p-6 text-black font-body">
            {step === 'cart' && (
              <>
                <ul className="divide-y-4 divide-black">
                  {lines.map(({ product: p, quantity }) => (
                    <li key={p.id} className="py-4 flex flex-wrap items-center gap-3">
                      <Link to={`/producto/${p.slug}`} className="flex-1 font-bold underline">{p.name}</Link>
                      <select value={quantity} aria-label={`Cantidad de ${p.name}`}
                        onChange={(e) => setQuantity(p.id, Number(e.target.value))}
                        className="border-4 border-brand-black rounded-md px-2 bg-white">
                        {Array.from({ length: p.stock }, (_, i) => (
                          <option key={i} value={i + 1}>{i + 1}</option>
                        ))}
                      </select>
                      <span className="w-28 text-right">{money.format(Number(p.price) * quantity)}</span>
                      <button type="button" onClick={() => setQuantity(p.id, 0)} className="underline text-sm">Quitar</button>
                    </li>
                  ))}
                </ul>
                <p className="text-right text-2xl font-bold my-4">Total: {money.format(total)}</p>
                <div className="text-right">
                  <button type="button" onClick={() => setStep('payment')} className={button}>Continuar al pago</button>
                </div>
              </>
            )}

            {(step === 'payment' || step === 'processing') && (
              <form onSubmit={pay} className="space-y-4">
                <p className="bg-brand-yellow border-4 border-brand-black rounded-md p-3 text-sm font-bold">
                  Modo de prueba: no se hará ningún cobro. No escribas datos de una tarjeta real.
                </p>
                <label className="block">Nombre<input name="name" required className={field} /></label>
                <label className="block">Correo<input name="email" type="email" required className={field} /></label>
                <label className="block">Tarjeta de prueba
                  <input name="card" required inputMode="numeric" autoComplete="off" defaultValue="4242 4242 4242 4242" className={field} />
                </label>
                <p role="alert" className="text-red-700 text-sm">{error}</p>
                <div className="flex justify-between items-center gap-3">
                  <button type="button" onClick={() => setStep('cart')} disabled={step === 'processing'} className="underline">Volver al carrito</button>
                  <button type="submit" disabled={step === 'processing'} className={button}>
                    {step === 'processing' ? 'Procesando…' : `Pagar ${money.format(total)}`}
                  </button>
                </div>
              </form>
            )}

            {step === 'done' && (
              <div role="status" className="text-center space-y-3">
                <p className="font-display text-3xl">¡Pago aprobado!</p>
                <p>Pedido de prueba {receipt.order} por {money.format(receipt.total)}. No se realizó ningún cargo.</p>
                <Link to="/catalogo" className="underline">Seguir comprando</Link>
              </div>
            )}
          </ComicPanel>
        )}
      </section>
    </div>
  )
}
