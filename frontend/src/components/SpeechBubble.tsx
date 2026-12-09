import type { ReactNode } from 'react'

type SpeechBubbleProps = {
  children: ReactNode
  from?: string
  color?: 'white' | 'yellow'
  tailPosition?: 'left' | 'right' | 'bottom-left'
  className?: string
}

const colorStyles = {
  white: 'bg-brand-white text-brand-black',
  yellow: 'bg-brand-yellow text-brand-black',
}

const tailBorder = {
  white: '#FFFFFF',
  yellow: '#f99c00',
}

export default function SpeechBubble({
  children,
  from,
  color = 'white',
  tailPosition = 'bottom-left',
  className = '',
}: SpeechBubbleProps) {
  const fill = tailBorder[color]

  const tail =
    tailPosition === 'bottom-left' ? (
      <>
        <span
          className="absolute -bottom-[17px] left-8 w-0 h-0"
          style={{
            borderLeft: '14px solid transparent',
            borderRight: '4px solid transparent',
            borderTop: `18px solid #0A0A0A`,
          }}
        />
        <span
          className="absolute -bottom-[10px] left-9 w-0 h-0"
          style={{
            borderLeft: '11px solid transparent',
            borderRight: '3px solid transparent',
            borderTop: `14px solid ${fill}`,
          }}
        />
      </>
    ) : tailPosition === 'left' ? (
      <>
        <span
          className="absolute top-6 -left-[16px] w-0 h-0"
          style={{
            borderTop: '10px solid transparent',
            borderBottom: '10px solid transparent',
            borderRight: '16px solid #0A0A0A',
          }}
        />
        <span
          className="absolute top-6 -left-[10px] w-0 h-0"
          style={{
            borderTop: '8px solid transparent',
            borderBottom: '8px solid transparent',
            borderRight: `13px solid ${fill}`,
          }}
        />
      </>
    ) : (
      <>
        <span
          className="absolute top-6 -right-[17px] w-0 h-0"
          style={{
            borderTop: '10px solid transparent',
            borderBottom: '10px solid transparent',
            borderLeft: '16px solid #0A0A0A',
          }}
        />
        <span
          className="absolute top-6 -right-[10px] w-0 h-0"
          style={{
            borderTop: '8px solid transparent',
            borderBottom: '8px solid transparent',
            borderLeft: `13px solid ${fill}`,
          }}
        />
      </>
    )

  return (
    <div className={`relative ${className}`}>
      <div
        className={`relative border-4 border-brand-black rounded-2xl px-5 py-4 ${colorStyles[color]}`}
      >
        <p className="font-body font-medium leading-snug">{children}</p>
        {tail}
      </div>
      {from && (
        <p className="mt-2 ml-2 font-display text-lg tracking-wide text-brand-yellow">
          — {from}
        </p>
      )}
    </div>
  )
}