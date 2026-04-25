import type { Track } from '@/entities/track/model/types'
import type { TrackRepository } from './trackRepository'

const MUSIC_BASE_URL = `${import.meta.env.BASE_URL}music/`

const mockTracks: Track[] = [
  {
    id: 'track-1',
    title: 'Deep Focus',
    artist: 'Focus Flow',
    durationSec: 217,
    audioUrl: `${MUSIC_BASE_URL}music-1.mp3`,
    coverUrl:
      'https://images.unsplash.com/photo-1772736856751-34baaf544954?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-2',
    title: 'Calm Productivity',
    artist: 'Work Waves',
    durationSec: 225,
    audioUrl: `${MUSIC_BASE_URL}music-2.mp3`,
    coverUrl:
      'https://images.unsplash.com/photo-1773833499488-bc7fe1c146f8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-3',
    title: 'Morning Concentration',
    artist: 'Quiet Mind',
    durationSec: 342,
    audioUrl: `${MUSIC_BASE_URL}music-3.mp3`,
    coverUrl:
      'https://images.unsplash.com/photo-1773761542225-f13c0cecb166?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-4',
    title: 'Evening Clarity',
    artist: 'Silent Motion',
    durationSec: 303,
    audioUrl: `${MUSIC_BASE_URL}music-4.mp3`,
    coverUrl:
      'https://images.unsplash.com/photo-1774249890206-081fd2e702d5?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-5',
    title: 'Steady Attention',
    artist: 'Mind Current',
    durationSec: 337,
    audioUrl: `${MUSIC_BASE_URL}music-5.mp3`,
    coverUrl:
      'https://images.unsplash.com/photo-1774212999066-09c49fb4ea0f?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-6',
    title: 'Ambient Workflow',
    artist: 'North Echo',
    durationSec: 279,
    audioUrl: `${MUSIC_BASE_URL}music-6.mp3`,
    coverUrl:
      'https://images.unsplash.com/photo-1773929651401-04db346329dd?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-7',
    title: 'Soft Momentum',
    artist: 'Luma Fields',
    durationSec: 437,
    audioUrl: `${MUSIC_BASE_URL}music-7.mp3`,
    coverUrl:
      'https://images.unsplash.com/photo-1773941811614-834cc1392bcd?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-8',
    title: 'Clear Horizon',
    artist: 'Still Pulse',
    durationSec: 254,
    audioUrl: `${MUSIC_BASE_URL}music-8.mp3`,
    coverUrl:
      'https://images.unsplash.com/photo-1773820681050-0a836221436a?auto=format&fit=crop&w=400&q=80',
  },
]

export const mockTrackRepository: TrackRepository = {
  async list() {
    return mockTracks
  },
}
