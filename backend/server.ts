import { createHash, randomUUID, timingSafeEqual } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import express, { type RequestHandler, type ErrorRequestHandler } from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import { db } from './db.js'

const { JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env
if (!JWT_SECRET || !ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Faltan variables de entorno')

const app = express()
if (process.env.NODE_ENV !== 'production') app.use(cors())
app.use(express.json({ limit: '100kb' }))

const productSchema = z.object({
  name: z.string().min(1).max(160),
  description: z.string().max(5000),
  price: z.coerce.number().nonnegative(),
  stock: z.coerce.number().int().nonnegative(),
  images: z.array(z.string().url()),
  category: z.enum(['vinilos', 'cds', 'casetes', 'figuras', 'comics', 'manga', 'libros']),
  author: z.string().max(160).nullish(),
  releaseDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullish().or(z.literal('')),
  isActive: z.boolean(),
})

const rows = async (sql: string, values: unknown[] = []) => {
  const [result] = await db.query(sql, values)
  return (result as any[]).map((p) => ({
    ...p,
    images: typeof p.images === 'string' ? JSON.parse(p.images) : p.images,
    isActive: Boolean(p.isActive),
    isFeatured: Boolean(p.isFeatured),
  }))
}
const values = (data: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(data).map(([k, v]) =>
    [k, k === 'images' ? JSON.stringify(v) : v === '' && k === 'releaseDate' ? null : v]))

app.get('/api/products', async (_req, res) => {
  res.json(await rows('SELECT * FROM products WHERE isActive = TRUE ORDER BY createdAt DESC'))
})
app.get('/api/products/:slug', async (req, res) => {
  const [product] = await rows('SELECT * FROM products WHERE slug = ? AND isActive = TRUE', [req.params.slug])
  product ? res.json(product) : res.status(404).json({ error: 'No encontrado' })
})

// Pedido simulado: el total y las existencias se validan aquí, no en el navegador
const orderSchema = z.object({
  name: z.string().min(1).max(160),
  email: z.string().email(),
  items: z.record(z.string(), z.number().int().positive()),
})
app.post('/api/orders', async (req, res) => {
  const { name, email, items } = orderSchema.parse(req.body)
  const conn = await db.getConnection()
  try {
    await conn.beginTransaction()
    let total = 0
    for (const [id, quantity] of Object.entries(items)) {
      const [update] = await conn.query<any>(
        'UPDATE products SET stock = stock - ? WHERE id = ? AND isActive = TRUE AND stock >= ?',
        [quantity, id, quantity])
      if (!update.affectedRows) {
        await conn.rollback()
        return void res.status(409).json({ error: 'Ya no hay existencias suficientes' })
      }
      const [[product]] = await conn.query<any>('SELECT price FROM products WHERE id = ?', [id])
      total += Number(product.price) * quantity
    }
    const id = randomUUID()
    await conn.query('INSERT INTO orders (id,name,email,total,items) VALUES (?,?,?,?,?)',
      [id, name, email, total, JSON.stringify(items)])
    await conn.commit()
    res.status(201).json({ order: `MP-${id.slice(0, 6).toUpperCase()}`, total })
  } catch (error) {
    await conn.rollback()
    throw error
  } finally {
    conn.release()
  }
})

const same = (a: string, b: string) =>
  timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest())
app.post('/api/auth/login', (req, res) => {
  const { email = '', password = '' } = req.body ?? {}
  if (!same(String(email), ADMIN_EMAIL) || !same(String(password), ADMIN_PASSWORD))
    return void res.status(401).json({ error: 'Correo o contraseña incorrectos' })
  res.json({ token: jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '8h' }) })
})

const auth: RequestHandler = (req, res, next) => {
  try {
    jwt.verify(req.headers.authorization?.replace('Bearer ', '') ?? '', JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Sesión no válida' })
  }
}
app.use('/api/admin', auth)
app.get('/api/admin/products', async (_req, res) => {
  res.json(await rows('SELECT * FROM products ORDER BY createdAt DESC'))
})
app.get('/api/admin/orders', async (_req, res) => {
  const [list] = await db.query('SELECT id,name,total,createdAt FROM orders ORDER BY createdAt DESC LIMIT 20')
  res.json(list)
})
app.post('/api/admin/products', async (req, res) => {
  const data = productSchema.parse(req.body)
  const id = randomUUID()
  const base = data.name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
  await db.query('INSERT INTO products SET ?', [{ ...values(data), id, slug: `${base}-${id.slice(0, 6)}` }])
  res.status(201).json({ id })
})
app.patch('/api/admin/products/:id', async (req, res) => {
  const data = productSchema.partial().parse(req.body)
  await db.query('UPDATE products SET ? WHERE id = ?', [values(data), req.params.id])
  res.json({ ok: true })
})
app.delete('/api/admin/products/:id', async (req, res) => {
  const sql = req.query.hard === 'true'
    ? 'DELETE FROM products WHERE id = ?'
    : 'UPDATE products SET isActive = FALSE WHERE id = ?'
  await db.query(sql, [req.params.id])
  res.json({ ok: true })
})
app.use('/api', (_req, res) => void res.status(404).json({ error: 'No encontrado' }))

// Un solo servicio: el backend también entrega el frontend compilado
const dist = fileURLToPath(new URL('../frontend/dist', import.meta.url))
app.use(express.static(dist))
app.use((_req, res) => res.sendFile('index.html', { root: dist }))

const onError: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof z.ZodError) return void res.status(400).json({ error: 'Datos no válidos' })
  console.error(error)
  res.status(500).json({ error: 'Error del servidor' })
}
app.use(onError)

app.listen(Number(process.env.PORT) || 4000)
