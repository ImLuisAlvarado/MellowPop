# mellowpop

Tienda en línea de cultura pop en físico (vinilos, CDs, casetes, cómics, manga, libros y figuras) en Guaymas, Sonora. Diseño pop art / cómic en amarillo, negro y blanco.

**Estado:** MVP de demostración. El pago es **simulado**: no se hace ningún cobro.

**URL de producción:** _pendiente_

## Funciones

- Portada con splash, slider, "Sobre nosotros", categorías, "Visítanos" y reproductor de música.
- Catálogo con filtro por categoría y búsqueda por título o autor.
- Detalle de producto: imágenes, autor, fecha de publicación, existencias y carrito.
- Carrito y pago de prueba que registra el pedido y descuenta existencias.
- Panel `/admin`: crear, editar, activar, desactivar y borrar productos; ver últimos pedidos.

## Tecnologías

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router.
- **Backend:** Node, TypeScript, Express, mysql2, Zod, JWT.
- **Base de datos:** TiDB Cloud Starter (compatible con MySQL).
- **Deploy:** un Web Service en Render (API y frontend) y GitHub Actions.

## Estructura

```text
pop-culture-store/
├── .github/workflows/ci.yml
├── frontend/
├── backend/
└── README.md
```

## Instalación local

Requisitos: Node 20.12 o superior, npm, Git y una instancia de TiDB.

```bash
# Terminal 1
cd backend
npm install
cp .env.example .env   # completar antes de seguir
npm run setup          # crea tablas y productos de ejemplo (solo la primera vez)
npm run dev

# Terminal 2
cd frontend
npm install
echo "VITE_API_URL=http://localhost:4000" > .env
npm run dev
```

### Variables del backend

```env
DATABASE_URL="mysql://USUARIO:CONTRASEÑA@HOST:4000/test"
JWT_SECRET="cadena-larga-y-aleatoria"
ADMIN_EMAIL="admin@ejemplo.com"
ADMIN_PASSWORD="contraseña-larga"
PORT=4000
```

El administrador se define con `ADMIN_EMAIL` y `ADMIN_PASSWORD`. No hay registro de usuarios. Nunca subas archivos `.env`.

## Datos

- `products`: id, name, slug, description, price, stock, images (JSON), category, author, releaseDate, isFeatured, isActive, createdAt, updatedAt.
- `orders`: id, name, email, total, items (JSON), createdAt.

Categorías válidas: `vinilos`, `cds`, `casetes`, `figuras`, `comics`, `manga`, `libros`.
El catálogo público solo muestra productos con `isActive = true`.

## API

| Método y ruta | Uso |
|---|---|
| `GET /api/products`, `GET /api/products/:slug` | Catálogo público |
| `POST /api/orders` | Pedido de prueba |
| `POST /api/auth/login` | Acceso del administrador |
| `GET, POST /api/admin/products` | Listar y crear |
| `PATCH /api/admin/products/:id` | Editar, desactivar o restaurar |
| `DELETE /api/admin/products/:id` | Desactivar (`?hard=true` borra) |
| `GET /api/admin/orders` | Últimos 20 pedidos |

## Deploy

Configuración del Web Service en Render (rama `master`, raíz del repositorio):

- **Build:** `cd frontend && npm install --include=dev && npm run build && cd ../backend && npm install`
- **Start:** `cd backend && npm start`
- **Variables:** las del backend (sin `PORT`) y `NODE_ENV=production`.
- **Auto-Deploy:** `After CI Checks Pass`.

Cada push a `master` ejecuta GitHub Actions. Si todo pasa, Render publica. Las tablas se crean con `npm run setup`, no en cada deploy.

## Avance

### Logrado

- [x] Landing "About Us" con componentes de cómic.
- [x] Rutas, transiciones, catálogo, detalle y carrito.
- [x] Backend con CRUD, soft-delete, borrado físico y validaciones.
- [x] Login de administrador con JWT y panel.
- [x] Estados de carga y error; carga diferida de imágenes en el catálogo.

### Por verificar

- [ ] Deploy en Render y primer workflow en verde.
- [ ] Flujo completo en producción: navegación, compra, login y CRUD.

### Pendiente

- [ ] Productos destacados en la portada y opción `isFeatured` en el panel.
- [ ] Contraste WCAG AA e imágenes responsivas.
- [ ] Pruebas automatizadas.
- [ ] Archivo `LICENSE`.

## Próximos pasos

Pago real con Stripe o Mercado Pago, cancelación de pedidos con reposición de existencias, detalle de productos en cada pedido, subida de imágenes y filtros por precio y disponibilidad.