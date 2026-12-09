import type { ReactNode } from 'react'

type ComicPanelProps = {
  children: ReactNode
  className?: string
  tone?: 'light' | 'dark' | 'yellow'
  shadow?: 'black' | 'yellow'
}

const toneStyles = {
  light: 'bg-brand-white text-brand-black',
  dark: 'bg-panel-800 text-brand-white',
  yellow: 'bg-brand-yellow text-brand-black',
}

const shadowStyles = {
  black: 'shadow-comic',
  yellow: 'shadow-comic-yellow',
}

export default function ComicPanel({
  children,
  className = '',
  tone = 'light',
  shadow = 'black',
}: ComicPanelProps) {
  return (
    <div
      className={`border-4 border-brand-black rounded-md ${toneStyles[tone]} ${shadowStyles[shadow]} ${className}`}
    >
      {children}
    </div>
  )
}