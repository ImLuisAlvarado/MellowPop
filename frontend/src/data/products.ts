// En producción la API vive en el mismo dominio; en local, sin variable, se usan datos de ejemplo
export const API_URL: string | undefined =
  import.meta.env.VITE_API_URL || (import.meta.env.PROD ? window.location.origin : undefined)

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number | string // Prisma Decimal llega como string
  stock: number
  images: string[]
  category: string
  isFeatured: boolean
  isActive: boolean
  author?: string
  releaseDate?: string // formato AAAA-MM-DD
}

export const categoryLabels: Record<string, string> = {
  vinilos: 'Vinilos',
  cds: 'CDs',
  casetes: 'Casetes',
  figuras: 'Figuras',
  comics: 'Cómics',
  manga: 'Manga',
  libros: 'Libros',
}

const demo = (id: string, name: string, category: string, price: number, stock: number): Product => ({
  id, name, category, price, stock,
  slug: `demo-${id}`,
  description: 'Producto de ejemplo.',
  images: [],
  isFeatured: id === '1',
  isActive: true,
  author: 'Autor de ejemplo',
  releaseDate: '2025-01-15',
})

export const mockProducts: Product[] = [
  demo('1', 'Vinilo de ejemplo', 'vinilos', 650, 3),
  demo('2', 'CD de ejemplo', 'cds', 220, 8),
  demo('3', 'Casete de ejemplo', 'casetes', 180, 0),
  demo('4', 'Figura de ejemplo', 'figuras', 480, 2),
  demo('5', 'Cómic de ejemplo', 'comics', 95, 12),
  demo('6', 'Manga de ejemplo', 'manga', 149, 6),
  demo('7', 'Libro de ejemplo', 'libros', 320, 1),
]
