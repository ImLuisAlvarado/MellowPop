import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ComicPanel from '../components/ComicPanel'
import { useCart } from '../context/Cart.tsx'
import { categoryLabels, mockProducts, type Product } from '../data/products'
import BackButton from '../components/BackButton.tsx'

const API_URL = import.meta.env.VITE_API_URL
const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' })
const date = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeZone: 'UTC' })

export default function ProductDetail() {
  const { slug } = useParams()
  const { items, add } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing' | 'error'>('loading')
  const [image, setImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        let found: Product | undefined
        if (!API_URL) {
          found = mockProducts.find((p) => p.slug === slug)
        } else {
          const res = await fetch(`${API_URL}/api/products/${slug}`, { signal: controller.signal })
          if (!res.ok && res.status !== 404) throw new Error(`HTTP ${res.status}`)
          if (res.ok) found = await res.json()
        }
        if (!found || found.isActive === false) return setStatus('missing')
        setProduct(found)
        setStatus('ready')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }
    load()
    return () => controller.abort()
  }, [slug])

  if (status !== 'ready' || !product) {
    return (
      <div className="min-h-screen bg-[#27272A] px-6 py-16 text-center font-body text-white">
        <p role="status" className="mb-4">
          {status === 'loading' && 'Cargando producto…'}
          {status === 'missing' && 'Este producto ya no está disponible.'}
          {status === 'error' && 'No se pudo cargar el producto. Recarga la página.'}
        </p>
        <Link to="/catalogo" className="text-brand-yellow underline">Volver al catálogo</Link>
      </div>
    )
  }

  const available = Math.max(product.stock - (items[product.id] ?? 0), 0)
  const selected = Math.min(quantity, available)
  const details = [
    ['Autor / artista', product.author],
    ['Fecha de publicación', product.releaseDate && date.format(new Date(product.releaseDate))],
    ['Categoría', categoryLabels[product.category] ?? product.category],
    ['Existencias', product.stock > 0 ? `${product.stock} disponibles` : 'Agotado'],
  ]

  return (
    <div className="min-h-screen bg-[#27272A]">
      <section className="max-w-6xl mx-auto px-6 pt-8 pb-32">
        <BackButton />

        <div className="grid md:grid-cols-2 gap-8 mt-6 items-start">
          <div>
            <ComicPanel tone="light" className="overflow-hidden">
              <div className="aspect-square bg-brand-yellow grid place-items-center">
                {product.images[image] ? (
                  <img src={product.images[image]} alt={product.name} className="w-full h-full object-contain" />
                ) : (
                  <span className="font-display text-5xl text-black">mellowpop</span>
                )}
              </div>
            </ComicPanel>
            {product.images.length > 1 && (
              <div className="flex gap-3 mt-4 flex-wrap">
                {product.images.map((src, i) => (
                  <button key={src} type="button" onClick={() => setImage(i)} aria-label={`Ver imagen ${i + 1}`}
                    aria-pressed={i === image}
                    className={`w-20 h-20 border-4 rounded-md overflow-hidden ${i === image ? 'border-brand-yellow' : 'border-brand-black'}`}>
                    <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <ComicPanel tone="light" className="p-6 text-black">
            <h1 className="font-display text-4xl tracking-wide mb-2">{product.name}</h1>
            <p className="font-body text-3xl font-bold mb-4">{money.format(Number(product.price))}</p>
            <p className="font-body leading-relaxed mb-6">{product.description}</p>

            <dl className="font-body text-sm grid grid-cols-2 gap-y-2 mb-6">
              {details.map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="font-bold">{label}</dt>
                  <dd>{value || 'Sin dato'}</dd>
                </div>
              ))}
            </dl>

            <div className="flex gap-3">
              <select value={selected} onChange={(e) => setQuantity(Number(e.target.value))}
                disabled={available === 0} aria-label="Cantidad"
                className="border-4 border-brand-black rounded-md px-3 bg-white">
                {Array.from({ length: available }, (_, i) => (
                  <option key={i} value={i + 1}>{i + 1}</option>
                ))}
              </select>
              <button type="button" disabled={available === 0}
                onClick={() => add(product.id, selected, product.stock)}
                className="flex-1 font-display text-xl bg-brand-yellow border-4 border-brand-black rounded-md py-3 hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100">
                {available > 0 ? 'Agregar al carrito' : 'Sin más existencias'}
              </button>
            </div>
            <p role="status" className="font-body text-sm mt-3">
              {items[product.id] ? `Tienes ${items[product.id]} en el carrito.` : ''}
            </p>
          </ComicPanel>
        </div>
      </section>
    </div>
  )
}