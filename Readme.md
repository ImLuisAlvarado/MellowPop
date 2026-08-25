# Pop Culture Store

Tienda en línea de mercancía de cultura popular (vinilos, CDs, figuras, coleccionables, etc.).  
Frontend en **React + TypeScript + Vite + Tailwind CSS** con diseño estilo **pop art / cómic** (texturas de puntos, paneles, speech bubbles).  
Backend en **Node + TypeScript** (Express/Fastify) con base de datos relacional.

## Objetivo

- Permitir al dueño del negocio actualizar el catálogo de manera sencilla.
- Ofrecer una experiencia de navegación atractiva, con transiciones fluidas y un diseño vanguardista en **amarillo, negro y blanco**, inspirado en cómics y pop art.
- Implementar CRUD de productos con **soft-delete** y opción de borrado físico.
- Entregar una landing inicial con sección **"About Us"** y estética de cómic (paneles, texturas de puntos, speech bubbles).

---

## Estilo visual

- **Paleta**:
  - Amarillo: `#FFD600`
  - Negro: `#0A0A0A`
  - Blanco: `#FFFFFF`
  - Grises: `#18181B`, `#27272A`
- **Estética**:
  - Fondos oscuros, paneles claros, acentos amarillos.
  - Tipografía display tipo cómic para títulos (ej. "Bangers") + sans limpia para texto (ej. "Inter").
  - Texturas de **halftone / Ben-Day dots** (patrones de puntos) como fondos.
  - Secciones enmarcadas como **paneles de cómic** (bordes gruesos negros, sombra dura).
  - **Speech bubbles** para frases del "About Us", misión, testimonios, etc.
- **Transiciones**:
  - Entre páginas: fade + slide.
  - En scroll: reveal de secciones.
  - En hover: escala + sombra en tarjetas de productos.

---

## Arquitectura

- **frontend/**: React + Vite + TypeScript + Tailwind + Framer Motion.
- **backend/**: Node + TypeScript + Express/Fastify + Prisma/Drizzle + PostgreSQL.
- **Auth**: JWT simple para el panel de administración.
- **Deploy**:
  - Frontend: Vercel / Netlify.
  - Backend: Railway / Render.
  - DB: PostgreSQL (Railway, Neon, etc.).

---

## Estructura del repositorio

```text
pop-culture-store/
├── frontend/
├── backend/
└── README.md
```

---

## Modelo de datos (productos)

Tabla `products`:

- `id` (UUID)
- `name` (string)
- `slug` (string, único)
- `description` (texto)
- `price` (decimal)
- `stock` (int)
- `images` (array de URLs)
- `category` (string: vinilos, cds, figuras, etc.)
- `isFeatured` (bool)
- `isActive` (bool) -> usado para **soft-delete**
- `createdAt`, `updatedAt`

Reglas:

- El catálogo público solo muestra `isActive = true`.
- El admin puede:
  - Crear, editar, activar/desactivar (`isActive`).
  - Borrar físicamente (con confirmación).

---

## Milestones

### Milestone 0 Configuración inicial

- [ ] Crear repositorio en GitHub.
- [ ] Inicializar proyecto con estructura `frontend/` y `backend/`.
- [ ] Configurar:
  - [ ] Frontend: Vite + React + TypeScript + Tailwind.
  - [ ] Backend: Node + TypeScript + Express/Fastify + Prisma/Drizzle.
- [ ] Agregar `.gitignore`, `README.md`, `LICENSE`.
- [ ] Definir variables de entorno base (`.env.example`).

---

### Milestone 1 Frontend: landing "About Us" estilo cómic

- [ ] Configurar Tailwind con:
  - [ ] Colores brand (amarillo, negro, blanco, grises).
  - [ ] Fuentes display (cómic) y body.
  - [ ] Utilidades `shadow-comic`, `bg-halftone-*`.
- [ ] Crear componentes base:
  - [ ] `ComicPanel` (wrapper con borde y sombra dura).
  - [ ] `SpeechBubble` (con variantes de color y posición de "tail").
  - [ ] `HalftoneBackground` (componente o clase utilitaria).
- [ ] Implementar página `About`:
  - [ ] Hero panel con título y patrón de puntos.
  - [ ] SecciÃ³n "About Us" con texto y speech bubbles.
  - [ ] Sección "Qué encontrarás" (grid de categorías).
  - [ ] Sección "Visítanos" (ubicación, redes).
  - [ ] Footer simple.
- [ ] Ajustar diseño mobile-first (que se vea bien en celular).
- [ ] Revisar contrastes y accesibilidad básica.

---

### Milestone 2 Backend: base de datos y productos (CRUD)

- [ ] Definir schema de `products` (con `isActive` para soft-delete).
- [ ] Configurar conexión a PostgreSQL.
- [ ] Implementar migraciones iniciales.
- [ ] Endpoints:
  - [ ] `GET /api/products` (público, solo activos).
  - [ ] `GET /api/products/:slug`.
  - [ ] `POST /api/admin/products` (crear).
  - [ ] `PATCH /api/admin/products/:id` (actualizar).
  - [ ] `DELETE /api/admin/products/:id` (soft-delete: `isActive = false`).
  - [ ] `POST /api/admin/products/:id/restore` (restaurar).
  - [ ] (Opcional) `DELETE /api/admin/products/:id?hard=true` (borrado físico).
- [ ] Validaciones básicas con Zod/Valibot.
- [ ] Pruebas manuales con Postman/Insomnia.

---

### Milestone 3 Autenticación para admin

- [ ] Definir modelo `User` (email, password hash, rol).
- [ ] Endpoints:
  - [ ] `POST /api/auth/login`.
  - [ ] `POST /api/auth/register` (solo para primer admin, o deshabilitado).
  - [ ] Middleware de protección de rutas `/api/admin/**`.
- [ ] Generar JWT y validar en backend.
- [ ] Documentar cómo crear el primer usuario admin (script o seed).

---

### Milestone 4 Frontend: estructura y páginas públicas

- [ ] Configurar Tailwind con la paleta amarillo/negro/blanco.
- [ ] Crear layout principal (`MainLayout`) con:
  - [ ] Navbar responsive.
  - [ ] Footer.
- [ ] Implementar router (React Router).
- [ ] Páginas:
  - [ ] `Home` (hero, categorías destacadas, productos featured).
  - [ ] `Catalog` (lista de productos con filtros por categoría y búsqueda).
  - [ ] `ProductDetail` (imágenes, descripción, precio, stock).
- [ ] Consumir endpoints públicos de productos.
- [ ] Agregar transiciones básicas entre rutas (Framer Motion).

---

### Milestone 5 Frontend: panel de administración

- [ ] Crear `AdminLayout` (sidebar o navbar de admin).
- [ ] Páginas de admin:
  - [ ] `AdminLogin` (formulario de login).
  - [ ] `AdminDashboard` (resumen: total productos, activos, inactivos).
  - [ ] `AdminProducts` (tabla/lista de productos con estado `isActive`).
  - [ ] `AdminProductForm` (crear/editar producto).
- [ ] Funcionalidades:
  - [ ] Listar todos los productos (activos e inactivos).
  - [ ] Crear nuevo producto.
  - [ ] Editar producto existente.
  - [ ] Soft-delete (toggle `isActive`).
  - [ ] Restaurar producto (activar de nuevo).
  - [ ] (Opcional) Borrado físico con confirmación.
- [ ] Guardar token JWT en localStorage/cookie y usarlo en llamadas al backend.
- [ ] Proteger rutas de admin en frontend (redirigir a login si no hay token).

---

### Milestone 6 Mejoras de UX y diseño "vanguardista"

- [ ] Implementar animaciones avanzadas:
  - [ ] Reveal en scroll para secciones.
  - [ ] Transiciones entre páginas más elaboradas (slide + fade).
  - [ ] Microinteracciones en botones y tarjetas.
- [ ] Refinar paleta y contrastes (accesibilidad WCAG AA).
- [ ] Agregar estados de carga (skeletons) y errores.
- [ ] Optimizar imágenes (lazy loading, tamaños responsivos).
- [ ] Ajustar diseño mobile-first.

---

### Milestone 7 Deploy y documentación final

- [ ] Configurar variables de entorno en los servicios de deploy.
- [ ] Deploy del backend (Railway/Render) con migraciones automáticas.
- [ ] Deploy del frontend (Vercel/Netlify).
- [ ] Probar flujo completo en producción:
  - [ ] Navegación pública.
  - [ ] Login de admin.
  - [ ] CRUD de productos.
- [ ] Documentar en el README:
  - [ ] Cómo levantar el proyecto en local.
  - [ ] Cómo configurar variables de entorno.
  - [ ] Cómo crear el primer admin.
  - [ ] URLs de producción.
- [ ] (Opcional) Agregar script de seed con productos de ejemplo.

---

## Tecnologías

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router.
- **Backend**: Node, TypeScript, Express/Fastify, Prisma/Drizzle, PostgreSQL, JWT.
- **DevOps**: GitHub, Vercel/Netlify, Railway/Render.

---

## Instalación local

### Requisitos

- Node.js 20+ (LTS recomendado).
- npm o pnpm.
- Git.
- Docker para correr PostgreSQL en contenedor.

### Pasos generales

```bash
# Clonar el repo
git clone <URL_DE_TU_REPO>
cd pop-culture-store

# Backend
cd backend
npm install
cp .env.example .env
# Editar .env con tus variables (DB URL, JWT_SECRET, etc.)
npx prisma migrate dev
npm run dev

# Frontend (en otra terminal)
cd ../frontend
npm install
cp .env.example .env
# Editar .env con la URL de tu API
npm run dev
```

---

## Variables de entorno (ejemplo)

### Backend (`.env.example`)

```env
DATABASE_URL="postgresql://user:password@localhost:5432/pop_culture_store?schema=public"
JWT_SECRET="cambia-esto-por-una-clave-segura"
PORT=4000
NODE_ENV=development
```

### Frontend (`.env.example`)

```env
VITE_API_URL="http://localhost:4000"
```

---

## Seguridad básica

- Contraseñas hasheadas (bcrypt/argon2).
- JWT con expiración razonable.
- Validación de entrada en todos los endpoints.
- CORS configurado solo para el dominio del frontend.

---

## Próximos pasos (ideas)

- Carrito de compras y checkout (Stripe, PayPal, etc.).
- Sistema de categorías y etiquetas más avanzado.
- Búsqueda con filtros múltiples (precio, categoría, disponibilidad).
- Panel de analytics básico (productos más vistos, ventas, etc.).
