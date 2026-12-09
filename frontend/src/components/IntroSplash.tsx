import { motion, useReducedMotion } from 'framer-motion'
import HalftoneBackground from './HalftoneBackground'

type IntroSplashProps = {
  onEnter: () => void
}

function LogoMarkLarge() {
  return (
    <svg width="128" height="128" viewBox="0 0 128 128" aria-hidden="true">
      <circle cx="64" cy="64" r="58" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="4" />
      <circle cx="64" cy="64" r="58" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.15" />
      <circle cx="64" cy="64" r="43" fill="none" stroke="#FFD600" strokeWidth="2" opacity="0.55" />
      <circle cx="64" cy="64" r="30" fill="none" stroke="#FFD600" strokeWidth="2" opacity="0.35" />
      <circle cx="64" cy="64" r="16" fill="#FFD600" />
      <circle cx="64" cy="64" r="5.5" fill="#0A0A0A" />
    </svg>
  )
}

/**
 * Pantalla de entrada que se muestra cada vez que se carga la página.
 * No persiste estado (localStorage/sessionStorage) a propósito: la idea
 * es que el ritual de "tocar el logo para entrar" se repita en cada visita.
 */
export default function IntroSplash({ onEnter }: IntroSplashProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-yellow"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <HalftoneBackground
        dot="black"
        dotOpacity="opacity-15"
        fade={false}
        className="absolute inset-0"
      />

      <motion.button
        type="button"
        onClick={onEnter}
        aria-label="Entrar a mellowpop"
        className="relative z-10 flex flex-col items-center gap-4 px-8 py-6 rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-black/40"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 1.12, opacity: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        whileTap={{ scale: 0.94 }}
      >
        <div className="relative flex items-center justify-center w-40 h-40">
          {!reduceMotion && (
            <motion.span
              className="absolute rounded-full border-4 border-brand-white"
              animate={{ scale: [1, 1.45], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
              style={{ width: 128, height: 128 }}
            />
          )}
          <motion.div
            animate={reduceMotion ? {} : { scale: [1, 1.07, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <LogoMarkLarge />
          </motion.div>
        </div>

        <span className="font-display text-4xl sm:text-5xl text-brand-black tracking-wide">
          mellowpop
        </span>

        <motion.span
          className="font-body font-semibold text-xs tracking-[0.25em] uppercase text-brand-black/70"
          animate={reduceMotion ? {} : { opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          Toca el logo para entrar
        </motion.span>
      </motion.button>
    </motion.div>
  )
}