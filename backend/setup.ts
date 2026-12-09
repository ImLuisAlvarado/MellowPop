import { randomUUID } from 'node:crypto'
import { db } from './db.js'

await db.query(`CREATE TABLE IF NOT EXISTS products (
  id CHAR(36) PRIMARY KEY, name VARCHAR(160) NOT NULL, slug VARCHAR(200) NOT NULL UNIQUE,
  description TEXT NOT NULL, price DECIMAL(10,2) NOT NULL, stock INT NOT NULL,
  images JSON NOT NULL, category VARCHAR(40) NOT NULL, author VARCHAR(160), releaseDate DATE,
  isFeatured BOOLEAN NOT NULL DEFAULT FALSE, isActive BOOLEAN NOT NULL DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)`)
await db.query(`CREATE TABLE IF NOT EXISTS orders (
  id CHAR(36) PRIMARY KEY, name VARCHAR(160), email VARCHAR(200), total DECIMAL(10,2),
  items JSON, createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`)

const samples = [['Vinilo de ejemplo', 'vinilos', 650], ['CD de ejemplo', 'cds', 220],
  ['Figura de ejemplo', 'figuras', 480], ['Cómic de ejemplo', 'comics', 95],
  ['Manga de ejemplo', 'manga', 149], ['Libro de ejemplo', 'libros', 320]] as const
for (const [i, [name, category, price]] of samples.entries()) {
  await db.query(
    `INSERT IGNORE INTO products (id,name,slug,description,price,stock,images,category) VALUES (?,?,?,?,?,?,?,?)`,
    [randomUUID(), name, `ejemplo-${i + 1}`, 'Producto de ejemplo.', price, 5, '[]', category])
}
console.log('Base de datos lista')
await db.end()
