import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import HalftoneBackground from './HalftoneBackground'

import slider1 from '../assets/slider1.avif'
import slider2 from '../assets/slider2.avif'
import slider3 from '../assets/slider3.avif'
import slider4 from '../assets/slider4.avif'

const slides = [
  {
    id: 'vinilos',
    caption: 'Pared de vinilos',
    bg: slider1,
    icon: '♪',
  },
  {
    id: 'figuras',
    caption: 'Vitrina de figuras',
    bg: slider2,
    icon: '★',
  },
  {
    id: 'manga',
    caption: 'Rincón manga y cómics',
    bg: slider3,
    icon: '!',
  },
  {
    id: 'fachada',
    caption: 'Fachada — Guaymas, Sonora',
    bg: slider4 ,
    icon: '☆',
  },
]

function LogoMark() {
  return (
    <svg
      width="52"
      height="52"
      viewBox="0 0 52 52"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="26" cy="26" r="24" fill="#0A0A0A" stroke="#FFD600" strokeWidth="3" />
      <circle cx="26" cy="26" r="18" fill="none" stroke="#FFD600" strokeWidth="1.5" opacity="0.6" />
      <circle cx="26" cy="26" r="13" fill="none" stroke="#FFD600" strokeWidth="1.5" opacity="0.4" />
      <circle cx="26" cy="26" r="7" fill="#FFD600" />
      <circle cx="26" cy="26" r="2.4" fill="#0A0A0A" />
    </svg>
  )
}

export default function HeroSlider() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, 4500)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden border-b-4 border-brand-black">
      {/* Capa 0: slides */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slides[active].id}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            background: typeof slides[active].bg === 'string' && slides[active].bg.startsWith('linear-gradient')
              ? slides[active].bg
              : `url(${slides[active].bg}) center/cover no-repeat`
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        >
          <span
            className="absolute -bottom-10 font-display text-brand-white/[0.10] select-none"
            style={{ fontSize: '18rem', lineHeight: 1 }}
          >
            {slides[active].icon}
          </span>
          <span className="absolute bottom-5 left-5 font-body text-[11px] tracking-widest uppercase text-brand-white">
            {slides[active].caption}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Capa 1: textura de puntos, sobre la imagen */}
      <div className="absolute inset-0 z-[5]">
        <HalftoneBackground dot="yellow" fade={false} dotOpacity="opacity-20" className="h-full" />
      </div>

      {/* Capa 2: degradado para legibilidad */}
      <div
        className="absolute inset-0 z-[6]"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.35) 45%, rgba(10,10,10,0.75) 100%)',
        }}
      />

      {/* Capa 3: logo + copy, encima de todo */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-6"
        >
          <LogoMark />
          <span className="font-display text-4xl sm:text-5xl text-brand-yellow tracking-wide drop-shadow-[3px_3px_0_#0A0A0A]">
            mellowpop
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="font-display text-4xl sm:text-6xl md:text-7xl text-brand-white leading-[0.95] tracking-wide drop-shadow-[3px_3px_0_#0A0A0A]"
        >
          ¡TU COLECCIÓN
          <br />
          EMPIEZA AQUÍ!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="font-body font-medium text-brand-white/90 mt-4 max-w-md"
        >
          Vinilos, cómics, figuras y manga para quienes prefieren tener las
          cosas en las manos.
        </motion.p>

        <motion.a
          href="#sobre-nosotros"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          className="inline-block mt-7 font-display text-xl tracking-wide bg-brand-yellow text-brand-black border-4 border-brand-black rounded-md px-6 py-3 shadow-comic hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
        >
          SABER MÁS
        </motion.a>
      </div>

      {/* Indicadores del slider */}
      <div className="absolute z-10 bottom-5 left-0 right-0 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Ver imagen: ${s.caption}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={`h-2.5 rounded-full border-2 border-brand-black transition-all ${
              i === active
                ? 'w-7 bg-brand-yellow'
                : 'w-2.5 bg-brand-white/70 hover:bg-brand-yellow'
            }`}
          />
        ))}
      </div>
    </section>
  )
}