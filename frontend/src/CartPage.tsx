import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { API_URL, categoryLabels, type Product } from '../data/products'

const input = 'w-full border-4 border-brand-black rounded-md px-3 py-2 bg-white text-black'
const button = 'border-4 border-brand-black rounded-md px-3 py-1 bg-brand-yellow text-black font-bold'

export default function Admin() {
  const [token, setToken] = useState(() => localStorage.getItem('mellowpop-token') ?? '')
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<{ id: string; name: string; total: string }[]>([])
  const [editing, setEditing] = useState<Partial<Product> | null>(null)
  const [error, setError] = useState('')

  const logout = () => { localStorage.removeItem('mellowpop-token'); setToken('') }

  const api = useCallback(async (path: string, method = 'GET', body?: unknown) => {
    const res = await fetch(`${API_URL}/api${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: body ? JSON.stringify(body) : undefined,
    })
    const data = await res.json()
    if (res.status === 401 && token) logout()
    if (!res.ok) throw new Error(data.error)
    return data
  }, [token])

  const run = async (task: () => Promise<unknown>) => {
    setError('')
    try { await task() } catch (e) { setError((e as Error).message) }
  }
  const load = useCallback(async () => {
    setProducts(await api('/admin/products'))
    setOrders(await api('/admin/orders'))
  }, [api])
  useEffect(() => { if (token) run(load) }, [token, load])

  const login = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    run(async () => {
      const result = await api('/auth/login', 'POST', data)
      localStorage.setItem('mellowpop-token', result.token)
      setToken(result.token)
    })
  }

  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const body = { ...f, images: f.images.split(/\s+/).filter(Boolean), isActive: editing?.isActive ?? true }
    run(async () => {
      await api(`/admin/products${editing?.id ? `/${editing.id}` : ''}`, editing?.id ? 'PATCH' : 'POST', body)
      setEditing(null)
      await load()
    })
  }
  const change = (task: () => Promise<unknown>) => run(async () => { await task(); await load() })

  if (!API_URL) return <p className="p-10 text-white">El panel necesita el backend: define VITE_API_URL.</p>

  if (!token) return (
    <form onSubmit={login} className="max-w-sm mx-auto py-16 px-6 space-y-3 min-h-screen">
      <h1 className="font-display text-4xl text-brand-yellow">Administración</h1>
      <input name="email" type="email" required placeholder="Correo" className={input} />
      <input name="password" type="password" required placeholder="Contraseña" className={input} />
      <button className={button}>Entrar</button>
      <p role="alert" className="text-white">{error}</p>
    </form>
  )

  const active = products.filter((p) => p.isActive).length
  const sales = orders.reduce((sum, o) => sum + Number(o.total), 0)

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 pb-32 text-white font-body min-h-screen">
      <div className="flex justify-between items-center">
        <h1 className="font-display text-4xl text-brand-yellow">Administración</h1>
        <button onClick={logout} className="underline">Salir</button>
      </div>
      <p className="my-4">{products.length} productos, {active} activos, {products.length - active} inactivos</p>
      <p role="alert" className="text-brand-yellow">{error}</p>

      {editing ? (
        <form key={editing.id ?? 'new'} onSubmit={save} className="grid gap-3 max-w-xl">
          <label>Nombre<input name="name" required defaultValue={editing.name} className={input} /></label>
          <label>Descripción<textarea name="description" defaultValue={editing.description} className={input} /></label>
          <label>Precio<input name="price" type="number" step="0.01" min="0" required defaultValue={editing.price} className={input} /></label>
          <label>Existencias<input name="stock" type="number" min="0" required defaultValue={editing.stock} className={input} /></label>
          <label>Categoría
            <select name="category" defaultValue={editing.category} className={input}>
              {Object.entries(categoryLabels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <label>Autor / artista<input name="author" defaultValue={editing.author ?? ''} className={input} /></label>
          <label>Fecha de publicación<input name="releaseDate" type="date" defaultValue={editing.releaseDate ?? ''} className={input} /></label>
          <label>URLs de imágenes (una por línea)<textarea name="images" defaultValue={editing.images?.join('\n')} className={input} /></label>
          <div className="flex gap-3">
            <button className={button}>Guardar producto</button>
            <button type="button" onClick={() => setEditing(null)} className="underline">Cancelar</button>
          </div>
        </form>
      ) : (
        <>
          <button onClick={() => setEditing({})} className={button}>Nuevo producto</button>
          <ul className="divide-y divide-white/20 my-4">
            {products.map((p) => (
              <li key={p.id} className="py-3 flex flex-wrap gap-3 items-center">
                <span className="flex-1">{p.name} ({p.stock} en existencia){!p.isActive && ', inactivo'}</span>
                <button className={button} onClick={() => setEditing(p)}>Editar</button>
                <button className={button} onClick={() => change(() => api(`/admin/products/${p.id}`, 'PATCH', { isActive: !p.isActive }))}>
                  {p.isActive ? 'Desactivar' : 'Activar'}
                </button>
                <button className="underline" onClick={() => window.confirm(`¿Borrar “${p.name}” para siempre?`) && change(() => api(`/admin/products/${p.id}?hard=true`, 'DELETE'))}>
                  Borrar
                </button>
              </li>
            ))}
          </ul>
          <h2 className="font-display text-2xl text-brand-yellow mt-8">Últimos pedidos</h2>
          <p>Suma de estos pedidos: ${sales.toFixed(2)} MXN</p>
          <ul>{orders.map((o) => <li key={o.id}>{o.name}: ${o.total}</li>)}</ul>
        </>
      )}
    </div>
  )
}
