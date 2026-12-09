import type { ReactNode } from 'react'

type HalftoneBackgroundProps = {
  children?: ReactNode
  dot?: 'black' | 'yellow' | 'dark-yellow'
  /** Clases del contenedor exterior (posicionamiento, alto, etc.) — no afecta la opacidad de los puntos */
  className?: string
  /** Opacidad de la capa de puntos (clase Tailwind, ej. "opacity-30") */
  dotOpacity?: string
  fade?: boolean
}

export default function HalftoneBackground({
  children,
  dot = 'black',
  className = '',
  dotOpacity = 'opacity-30',
  fade = true,
}: HalftoneBackgroundProps) {
  const bg = dot === 'black' ? 'bg-halftone-black' : 'bg-halftone-yellow'

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className={`absolute inset-0 ${bg} bg-halftone ${dotOpacity} ${
          fade ? '[mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]' : ''
        }`}
        aria-hidden="true"
      />
      <div className="relative">{children}</div>
    </div>
  )
}