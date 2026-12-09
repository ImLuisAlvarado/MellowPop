// Tipos para las canciones del reproductor
export interface Track {
  title: string
  src: string
  cover?: string
}

// Tipos para las nuevas secciones
export interface Movie {
  title: string
  poster: string
  description: string
}

export interface MusicTrack {
  title: string
  cover: string
  src: string
  realName: string
  artist: string
  disc?: string
}

export interface YouTubeSong {
  title: string
  cover: string
  youtubeUrl: string
  artist: string
}

export interface LoveReason {
  text: string
}

export interface Promise {
  icon: string
  title: string
  text: string
}

export interface TimelineEvent {
  date: string
  title: string
  text: string
}

export interface StoryCard {
  id: string
  title: string
  coverImage: string
  text: string
  finalImage?: string
}

// === IMPORTAR ASSETS (CORRECCIÓN DE RUTAS) ===
import dreams from '../assets/dreams-2004-remaster-jrwr-4-l.opus'
import at from '../assets/l-imperatrice-agitations-tropicales-xzwnu-1.opus'
import toxicity from '../assets/system-of-a-down-toxicity-official-hd-video-q-50-ir-0.opus'

import mellow from '../assets/mellow.avif'


// === DATOS ===

// Playlist del reproductor
export const playlist: Track[] = [
  { title: 'Dreams - Fleetwood Mac', src: dreams, cover: mellow},
  { title: "AGITATIONS TROPICALES - L'Impératrice ", src: at, cover: mellow},
  { title: 'Toxicity - System Of A Down', src: toxicity, cover: mellow},
]

