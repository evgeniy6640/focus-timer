import type { Track } from '@/entities/track/model/types'

export interface TrackRepository {
  list(): Promise<Track[]>
}
