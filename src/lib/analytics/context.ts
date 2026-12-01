import { createContext } from 'react'
import type { Track } from './tracker'

export const TrackContext = createContext<Track | null>(null)
