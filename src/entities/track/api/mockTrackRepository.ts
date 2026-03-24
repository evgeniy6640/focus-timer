import type { Track } from '@/entities/track/model/types'
import type { TrackRepository } from './trackRepository'

const mockTracks: Track[] = [
  {
    id: 'track-1',
    title: 'Deep Focus',
    artist: 'Focus Flow',
    durationSec: 372,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-2',
    title: 'Calm Productivity',
    artist: 'Work Waves',
    durationSec: 425,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-3',
    title: 'Morning Concentration',
    artist: 'Quiet Mind',
    durationSec: 344,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1773761542225-f13c0cecb166?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-4',
    title: 'Evening Clarity',
    artist: 'Silent Motion',
    durationSec: 302,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1774249890206-081fd2e702d5?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-5',
    title: 'Steady Attention',
    artist: 'Mind Current',
    durationSec: 353,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1774212999066-09c49fb4ea0f?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-6',
    title: 'Ambient Workflow',
    artist: 'North Echo',
    durationSec: 279,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1773929651401-04db346329dd?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-7',
    title: 'Soft Momentum',
    artist: 'Luma Fields',
    durationSec: 420,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1774099113784-1d7ad4b4efc9?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-8',
    title: 'Clear Horizon',
    artist: 'Still Pulse',
    durationSec: 325,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1774124917021-6d5f82b765a1?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-9',
    title: 'Focused Breeze',
    artist: 'Aural Path',
    durationSec: 389,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1773820681050-0a836221436a?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-10',
    title: 'Midday Balance',
    artist: 'Calm Circuit',
    durationSec: 527,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1773833499488-bc7fe1c146f8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-11',
    title: 'Quiet Progress',
    artist: 'Echo Harbor',
    durationSec: 551,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1773941811614-834cc1392bcd?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-12',
    title: 'Night Session',
    artist: 'Drift State',
    durationSec: 513,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1773751392391-91e2b0324ced?auto=format&fit=crop&w=400&q=80',
  },

  {
    id: 'track-13',
    title: 'Gentle Focus',
    artist: 'Still Current',
    durationSec: 470,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1773635916213-23fd9a6c69cc?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-14',
    title: 'Productive Silence',
    artist: 'Blue Meadow',
    durationSec: 516,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1773924823024-8a2d6c187695?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-15',
    title: 'Late Night',
    artist: 'Velvet Air',
    durationSec: 438,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1773802463897-fd65ae4e819e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'track-16',
    title: 'Balanced Mind',
    artist: 'Soft Quiet',
    durationSec: 483,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    coverUrl:
      'https://images.unsplash.com/photo-1772736856751-34baaf544954?auto=format&fit=crop&w=400&q=80',
  },
]

export const mockTrackRepository: TrackRepository = {
  async list() {
    return mockTracks
  },
}
