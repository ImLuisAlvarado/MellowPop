import { useState, useRef, useEffect } from 'react'

export interface Track {
  title: string
  src: string
  cover?: string
}

interface AudioPlayerProps {
  tracks: Track[]
  currentTrackIndex?: number
  onTrackChange?: (index: number) => void
  isPlaying?: boolean
  onPlayingChange?: (isPlaying: boolean) => void
}

/**
 * Reproductor con piel diegética: en vez de una pill de controles
 * genérica, se presenta como un pequeño tocadiscos apoyado en la
 * esquina de la página, con un disco que gira mientras suena y un
 * brazo que se posa sobre el vinilo.
 */
export default function AudioPlayer({
  tracks,
  currentTrackIndex: externalTrackIndex,
  onTrackChange,
  isPlaying: externalIsPlaying,
  onPlayingChange,
}: AudioPlayerProps) {
  const [internalTrackIndex, setInternalTrackIndex] = useState(0)
  const [internalIsPlaying, setInternalIsPlaying] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const currentTrackIndex = externalTrackIndex ?? internalTrackIndex
  const isPlaying = externalIsPlaying ?? internalIsPlaying
  const currentTrack = tracks[currentTrackIndex]

  const setIsPlaying = (playing: boolean) => {
    if (externalIsPlaying !== undefined && onPlayingChange) {
      onPlayingChange(playing)
    } else {
      setInternalIsPlaying(playing)
    }
  }

  // Intenta reproducir el audio cuando el usuario interactúe por primera vez
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (audioRef.current && !hasStarted) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true)
            setHasStarted(true)
          })
          .catch(() => {
            // El navegador bloqueó el autoplay hasta un clic explícito
          })
      }
    }

    window.addEventListener('click', handleFirstInteraction, { once: true })
    window.addEventListener('keydown', handleFirstInteraction, { once: true })
    window.addEventListener('touchstart', handleFirstInteraction, { once: true })

    return () => {
      window.removeEventListener('click', handleFirstInteraction)
      window.removeEventListener('keydown', handleFirstInteraction)
      window.removeEventListener('touchstart', handleFirstInteraction)
    }
  }, [hasStarted])

  const togglePlay = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
      setHasStarted(true)
    }
  }

  const handleNext = () => {
    const nextIndex = (currentTrackIndex + 1) % tracks.length
    if (externalTrackIndex !== undefined && onTrackChange) {
      onTrackChange(nextIndex)
    } else {
      setInternalTrackIndex(nextIndex)
    }
  }

  const handlePrev = () => {
    const prevIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length
    if (externalTrackIndex !== undefined && onTrackChange) {
      onTrackChange(prevIndex)
    } else {
      setInternalTrackIndex(prevIndex)
    }
  }

  // Cuando cambia la canción en reproducción
  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play().catch(() => {})
    }
  }, [currentTrackIndex, isPlaying])

  // El disco siempre tiene la animación aplicada, pero se pausa con CSS
  const animationPlayState = isPlaying ? 'running' : 'paused'

  return (
    <div className="fixed bottom-6 right-6 z-10 flex items-end gap-2">
      {/* Elemento de audio nativo (invisible, controla el sonido real) */}
      <audio ref={audioRef} src={currentTrack?.src} onEnded={handleNext} />

      {/* Etiqueta de "funda" con el título */}
      <div
        aria-hidden="true"
        className="mb-1 hidden max-w-[130px] flex-col rounded-md border border-amber-100/20 bg-black/45 px-3 py-1.5 text-right shadow-lg backdrop-blur-md sm:flex"
      >
        <p className="truncate text-[11px] font-semibold text-white">
          {currentTrack?.title}
        </p>
        <p className="text-[9px] uppercase tracking-wider text-pink-200/70">
          {isPlaying ? 'Sonando ♪' : 'Pausado'} · {currentTrackIndex + 1}/{tracks.length}
        </p>
      </div>

      {/* Base del tocadiscos */}
      <div
        className="relative flex items-center gap-3 rounded-2xl border border-black bg-gradient-to-b from-[#F99C00] to-[#6c4400] px-4 py-3 shadow-2xl"
        role="group"
        aria-label={`Reproductor de música. ${currentTrack?.title ?? ''}`}
      >
        {/* Botón Anterior */}
        <button
          onClick={handlePrev}
          className="text-pink-100/70 transition-colors hover:text-white"
          title="Canción anterior"
          aria-label="Canción anterior"
        >
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
            <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
          </svg>
        </button>

        {/* Disco + brazo: hace de botón Play/Pause */}
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
          aria-pressed={isPlaying}
          className="relative flex h-16 w-16 items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-200 rounded-full"
        >
          {/* Vinilo */}
          <div
            className="h-14 w-14 rounded-full shadow-inner motion-safe:[animation-duration:3.4s] motion-safe:animate-spin"
            style={{
              backgroundImage:
                'repeating-radial-gradient(circle at center, #17101f 0px, #17101f 2px, #2a1f38 2.4px, #17101f 3px 6px)',
              animationPlayState,
            }}
          >
            {/* Etiqueta central del disco: la portada de la canción actual */}
            <div className="flex h-full w-full items-center justify-center">
              {currentTrack?.cover ? (
                <div className="h-6 w-6 overflow-hidden rounded-full ring-2 ring-pink-100/60">
                  <img
                    src={currentTrack.cover}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-4 w-4 rounded-full bg-pink-400 ring-2 ring-pink-100/60" />
              )}
            </div>
          </div>
        </button>

        {/* Botón Siguiente */}
        <button
          onClick={handleNext}
          className="text-pink-100/70 transition-colors hover:text-white"
          title="Siguiente canción"
          aria-label="Siguiente canción"
        >
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
          </svg>
        </button>
      </div>
    </div>
  )
}