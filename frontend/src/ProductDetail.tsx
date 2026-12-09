import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ComicPanel from './components/ComicPanel'
import HalftoneBackground from './components/HalftoneBackground'
import { API_URL, categoryLabels, mockProducts, type Product } from './data/products'
import BackButton from './components/BackButton'

const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' })
const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [params, setParams] = useSearchParams()
  const category = params.get('categoria') ?? ''
  const query = params.get('q') ?? ''

  const load = useCallback(async (signal?: AbortSignal) => {
    setStatus('loading')
    try {
      if (!API_URL) {
        setProducts(mockProducts)
      } else {
        const res = await fetch(`${API_URL}/api/products`, { signal })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        setProducts(await res.json())
      }
      setStatus('ready')
    } catch {
      if (!signal?.aborted) setStatus('error')
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal)
    return () => controller.abort()
  }, [load])

  const setFilter = (key: 'categoria' | 'q', value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const visible = products.filter(
    (p) =>
      p.isActive !== false &&
      (!category || p.category === category) &&
      normalize(p.name).includes(normalize(query.trim())),
  )

  return (
    <div className="min-h-screen bg-[#27272A]">
      <HalftoneBackground dot="black" dotOpacity="opacity-60" fade={false}>
        <section className="max-w-6xl mx-auto px-6 pt-12 pb-32">
          <div className="mb-6">
            <BackButton />
          </div>

          <h1 className="font-display text-5xl text-brand-yellow tracking-wide mb-8">Catálogo</h1>

          <input
            type="search"
            value={query}
            onChange={(e) => setFilter('q', e.target.value)}
            placeholder="Buscar por nombre"
            aria-label="Buscar productos por nombre"
            className="w-full md:max-w-md font-body bg-white text-black border-4 border-brand-black rounded-md px-4 py-3 focus:outline-none focus:ring-4 focus:ring-brand-yellow"
          />

          <div className="flex flex-wrap gap-3 my-6" role="group" aria-label="Filtrar por categoría">
            {[['', 'Todo'], ...Object.entries(categoryLabels)].map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={category === value}
                onClick={() => setFilter('categoria', value)}
                className={`font-display text-lg tracking-wide border-4 border-brand-black rounded-md px-4 py-1 focus-visible:ring-4 focus-visible:ring-white ${
                  category === value ? 'bg-brand-yellow text-black' : 'bg-white text-black hover:bg-yellow-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {status === 'loading' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5" aria-label="Cargando productos">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="h-72 bg-white/10 border-4 border-brand-black rounded-md animate-pulse" />
              ))}
            </div>
          )}

          {status === 'error' && (
            <div role="alert" className="font-body text-white">
              <p className="mb-3">No se pudo cargar el catálogo. Revisa tu conexión e intenta otra vez.</p>
              <button type="button" onClick={() => load()} className="bg-brand-yellow text-black font-bold border-4 border-brand-black rounded-md px-4 py-2">
                Reintentar
              </button>
            </div>
          )}

          {status === 'ready' && visible.length === 0 && (
            <p className="font-body text-white">No hay productos con esos filtros. Prueba otra búsqueda o elige “Todo”.</p>
          )}

          {status === 'ready' && visible.length > 0 && (
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {visible.map((p) => (
                <motion.li key={p.id} whileHover={{ scale: 1.04, rotate: -1 }}>
                  <Link to={`/producto/${p.slug}`} className="block h-full rounded-md focus-visible:ring-4 focus-visible:ring-brand-yellow">
                  <ComicPanel tone="light" className="h-full flex flex-col overflow-hidden hover:shadow-comic">
                    <div className="aspect-square bg-brand-yellow border-b-4 border-brand-black">
                      {p.images[0] ? (
                        <img src={p.images[0]} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full grid place-items-center font-display text-3xl text-black">mellowpop</div>
                      )}
                    </div>
                    <div className="p-3 flex flex-col flex-1 text-black">
                      <p className="font-body text-xs">{categoryLabels[p.category] ?? p.category}</p>
                      <h2 className="font-display text-xl leading-tight mb-2">{p.name}</h2>
                      <p className="font-body font-bold mt-auto">{money.format(Number(p.price))}</p>
                      <p className="font-body text-xs">{p.stock > 0 ? `${p.stock} disponibles` : 'Agotado'}</p>
                    </div>
                  </ComicPanel>
                  </Link>
                </motion.li>
              ))}
            </ul>
          )}
        </section>
      </HalftoneBackground>
    </div>
  )
}
