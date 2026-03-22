import type { Track } from '@/entities/track/model/types'
import type { TrackRepository } from './trackRepository'

const mockTracks: Track[] = [
  {
    id: 'track-1',
    title: 'Deep Focus',
    artist: 'Focus Flow',
    durationSec: 185,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-2',
    title: 'Calm Productivity',
    artist: 'Work Waves',
    durationSec: 212,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-3',
    title: 'Morning Concentration',
    artist: 'Quiet Mind',
    durationSec: 164,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=400&q=80',
  },
]

export const mockTrackRepository: TrackRepository = {
  async list() {
    return mockTracks
  },
}
