import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ComicPanel from './components/ComicPanel'
import SpeechBubble from './components/SpeechBubble'
import HalftoneBackground from './components/HalftoneBackground'
import HeroSlider from './components/HeroSlider'
import SectionCut from './components/SectionCut'
import IntroSplash from './components/IntroSplash'
import AudioPlayer from './components/AudioPlayer'
import { BrowserRouter, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'
import CartPage from './pages/CartPage'
import Admin from './pages/Admin'
import { CartProvider, useCart } from './context/Cart'

import {
  playlist,
} from './data/MellowData'

const categories = [
  { label: 'Vinilos', slug: 'vinilos', emoji: '♪' },
  { label: 'CDs', slug: 'cds', emoji: '◉' },
  { label: 'Figuras', slug: 'figuras', emoji: '★' },
  { label: 'Cómics', slug: 'comics', emoji: '!' },
  { label: 'Manga', slug: 'manga', emoji: '巻' },
  { label: 'Libros', slug: 'libros', emoji: '≡' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

// Tonos usados como fondo de sección — nunca negro puro, para que el
// negro (#0A0A0A) quede reservado a bordes, sombras y texto: así el corte
// entre panel blanco / franja gris / borde negro genera el contraste.
const GRAY_900 = '#18181B'
const GRAY_800 = '#27272A'

function Tienda() {
  // El splash se muestra en cada carga de la página (sin persistencia
  // en storage): así el ritual de "tocar el logo" se repite cada visita.
  const location = useLocation()
  const { count } = useCart()
  const [entered, setEntered] = useState(location.pathname === '/admin')

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [entered])

  return (
    <>
      <AnimatePresence>
        {!entered && <IntroSplash onEnter={() => setEntered(true)} />}
      </AnimatePresence>

      <div className="min-h-screen bg-panel-900">
      <header className="bg-brand-yellow border-b-4 border-brand-black bg-panel-900 sticky top-0 z-30">
        <HalftoneBackground dot="black" dotOpacity="opacity-10" fade={false}>
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 px-4 sm:px-6 py-3">
          <Link to="/" className="shrink-0 font-display text-2xl sm:text-3xl text-brand-white tracking-wide">
            mellowpop
          </Link>
          <nav className="flex items-center gap-3 sm:gap-5 whitespace-nowrap font-display text-lg sm:text-xl tracking-wide">
            {[['/', 'Inicio'], ['/catalogo', 'Catálogo']].map(([to, label]) => (
              <NavLink key={to} to={to}
                className={({ isActive }) => (isActive ? 'text-brand-yellow' : 'text-brand-white')}>
                {label}
              </NavLink>
            ))}
            <NavLink to="/carrito" aria-label={`Carrito, ${count} productos`}
              className={({ isActive }) => `relative shrink-0 p-2 ${isActive ? 'text-brand-yellow' : 'text-brand-white'}`}>
              <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
                <path d="M2 3h3l2.7 12.4h11.1L21 7H6" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 grid place-items-center rounded-full bg-brand-yellow text-black text-xs font-body font-bold">
                  {count}
                </span>
              )}
            </NavLink>
          </nav>
        </div>
        </HalftoneBackground>
      </header>

      <main>
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
          >
            <Routes location={location}>
              <Route path="/" element={
                <>
        {/* HERO: slider de imágenes con el logo superpuesto (z+1) */}
        <HeroSlider />

        {/* SOBRE NOSOTROS — fondo gris oscuro, corte dentado al entrar */}
        <div className="relative" style={{ background: '#2e2e33' }}>
          <SectionCut fill="#0000" />
          <section id="sobre-nosotros" className="max-w-6xl mx-auto px-6 py-20">
            <motion.p
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.5 }}
              variants={fadeUp}
              className="font-display text-2xl text-brand-white text-center mb-10 tracking-wide"
            >
              SOBRE NOSOTROS
            </motion.p>

            <div className="grid md:grid-cols-2 gap-10 items-center">
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.4 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <ComicPanel tone="yellow" className="relative p-6 md:p-8 overflow-hidden">
                  {/* acento de puntos en la esquina, detalle pop art */}
                  <div
                    className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-halftone-black bg-halftone opacity-40 pointer-events-none"
                    aria-hidden="true"
                  />
                  <p className="relative font-body leading-relaxed text-brand-white/90">
                    Tienda de Cultura Pop: Discos de Vinil, CDs, Casetes, Comics, Mangas, Libros, Coleccionables y más!
                  </p>
                </ComicPanel>
              </motion.div>

              <div className="flex flex-col gap-5">
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, amount: 0.6 }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <SpeechBubble color="white" tailPosition="left" from="Misión">
                    Poner en tus manos la cultura pop física que ya casi no
                    se encuentra en un solo lugar.
                  </SpeechBubble>
                </motion.div>
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, amount: 0.6 }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="self-end"
                >
                  <SpeechBubble
                    color="yellow"
                    tailPosition="right"
                    from="Cómo trabajamos"
                  >
                    Piezas revisadas una por una antes de empacarlas, sin
                    atajos.
                  </SpeechBubble>
                </motion.div>
              </div>
            </div>
          </section>
        </div>

        {/* QUÉ ENCONTRARÁS — gris un tono más claro, dots negros, corte dentado */}
        <div className="relative" style={{ background: GRAY_800 }}>
          <SectionCut fill={GRAY_800} />
          <HalftoneBackground dot="black" dotOpacity="opacity-60" fade={false}>
            <section id="que-encontraras" className="max-w-6xl mx-auto px-6 py-20">
              <motion.p
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.5 }}
                variants={fadeUp}
                className="font-display text-2xl text-brand-yellow text-center mb-10 tracking-wide"
              >
                QUÉ ENCONTRARÁS
              </motion.p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                {categories.map((c, i) => (
                  <motion.div
                    key={c.label}
                    className='group'
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.5 }}
                    variants={fadeUp}
                    transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                    whileHover={{ scale: 1.04, rotate: i % 2 === 0 ? -1 : 1 }}
                  >
                    <Link
                      to={`/catalogo?categoria=${c.slug}`}
                      aria-label={`Ver ${c.label} en el catálogo`}
                      className="block rounded-md focus-visible:ring-4 focus-visible:ring-brand-yellow"
                    >
                      <ComicPanel
                        tone="light"
                        className="p-6 flex flex-col items-center justify-center gap-2 h-32 cursor-pointer
                        group-hover:bg-brand-yellow group-hover:text-black transition-colors duration-300 relative overflow-hidden"
                      >
                        <div
                          className="absolute inset-0 bg-halftone opacity-0 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none"
                          style={{ color: '#0A0A0A' }}
                          aria-hidden="true"
                        />

                        {/* Contenido por encima de los puntos con z-10 */}
                        <span className="font-display text-3xl text-brand-black relative z-10">
                          {c.emoji}
                        </span>
                        <span className="font-display text-lg tracking-wide relative z-10">
                          {c.label.toUpperCase()}
                        </span>
                      </ComicPanel>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </section>
          </HalftoneBackground>
        </div>

        {/* VISÍTANOS — vuelve al gris oscuro, dots amarillos sutiles, corte dentado */}
        <div className="relative" style={{ background: GRAY_900 }}>
          <SectionCut fill={GRAY_900} />
          <HalftoneBackground dot="yellow" dotOpacity="opacity-40" fade={false}>
            <section className="max-w-6xl mx-auto px-6 py-20">
              <motion.p
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.5 }}
                variants={fadeUp}
                className="font-display text-2xl text-brand-yellow text-center mb-10 tracking-wide"
              >
                VISÍTANOS
              </motion.p>

              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.4 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
              >
                <ComicPanel
                  tone="yellow"
                  className="relative p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 rotate-1 overflow-hidden"
                >
                  <div
                    className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-halftone-black bg-halftone opacity-25 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <p className="font-display text-2xl mb-1">
                      GUAYMAS, SONORA
                    </p>
                    <p className="font-body font-medium">
                      Ven a hojear el catálogo en persona.
                    </p>
                  </div>
                  <div className="relative flex gap-3 flex-wrap">
                    <a
                      href="https://www.instagram.com/mellowpopmx/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram de mellowpop"
                      className="inline-flex items-center gap-2 font-display text-lg bg-brand-black text-brand-yellow border-4 border-brand-black rounded-md px-4 py-2 hover:bg-brand-white hover:text-brand-black transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-brand-black"
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                      Instagram
                    </a>

                    <a
                      href="https://www.facebook.com/mellowpopmx/?locale=es_LA"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook de mellowpop"
                      className="inline-flex items-center gap-2 font-display text-lg bg-brand-black text-brand-yellow border-4 border-brand-black rounded-md px-4 py-2 hover:bg-brand-white hover:text-brand-black transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-brand-black"
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                      Facebook
                    </a>

                    <a
                      href="mailto:facturamellow@gmail.com"
                      className="inline-flex items-center gap-2 font-display text-lg bg-brand-black text-brand-yellow border-4 border-brand-black rounded-md px-4 py-2 hover:bg-brand-white hover:text-brand-black transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-brand-black"
                    >
                      facturamellow@gmail.com
                    </a>
                  </div>
                </ComicPanel>
              </motion.div>
            </section>
          </HalftoneBackground>
        </div>

                </>
              } />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/producto/:slug" element={<ProductDetail />} />
              <Route path="/carrito" element={<CartPage />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </motion.div>
        </AnimatePresence>

        {/* Reproductor flotante: fuera de las rutas para que la música no se corte */}
      <AudioPlayer
        tracks={playlist}
        currentTrackIndex={currentTrackIndex}
        onTrackChange={setCurrentTrackIndex}
        isPlaying={isPlaying}
        onPlayingChange={setIsPlaying}
      />

      </main>

      <footer className="relative border-t-4 border-brand-black" style={{ background: GRAY_900 }}>
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-xl text-brand-yellow">
            mellowpop
          </span>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/mellowpopmx/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de mellowpop"
              className="font-display text-sm tracking-wide text-brand-white/80 hover:text-brand-yellow transition-colors"
            >
              INSTAGRAM
            </a>
            <span className="text-brand-white/30" aria-hidden="true">•</span>
            <a
              href="https://www.facebook.com/mellowpopmx/?locale=es_LA"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de mellowpop"
              className="font-display text-sm tracking-wide text-brand-white/80 hover:text-brand-yellow transition-colors"
            >
              FACEBOOK
            </a>
          </div>

          <p className="font-body text-sm text-brand-white/60 text-center">
            © 2026 mellowpop. Tienda de cultura pop en físico.
          </p>
        </div>
      </footer>
      </div>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Tienda />
      </CartProvider>
    </BrowserRouter>
  )
}