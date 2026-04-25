import { ref } from 'vue'

interface AudioPlayerControllerOptions {
  onEnded?: () => void | Promise<void>
  onError?: (error: unknown) => void
}

export function createAudioPlayerController(
  options: AudioPlayerControllerOptions = {},
) {
  const currentTimeSec = ref(0)
  const durationSec = ref(0)
  const isPlaying = ref(false)
  const volume = ref(1)

  const audio = typeof Audio === 'undefined' ? null : new Audio()

  if (audio) {
    audio.preload = 'metadata'
    audio.volume = volume.value

    audio.addEventListener('loadedmetadata', () => {
      durationSec.value = Number.isFinite(audio.duration) ? audio.duration : 0
    })

    audio.addEventListener('timeupdate', () => {
      currentTimeSec.value = Number.isFinite(audio.currentTime)
        ? audio.currentTime
        : 0
    })

    audio.addEventListener('play', () => {
      isPlaying.value = true
    })

    audio.addEventListener('pause', () => {
      isPlaying.value = false
    })

    audio.addEventListener('ended', () => {
      currentTimeSec.value = durationSec.value
      isPlaying.value = false
      void options.onEnded?.()
    })

    audio.addEventListener('error', () => {
      isPlaying.value = false
      options.onError?.(audio.error)
    })
  }

  function setSource(sourceUrl: string, fallbackDurationSec = 0) {
    if (!audio) return

    currentTimeSec.value = 0
    durationSec.value = fallbackDurationSec
    audio.src = sourceUrl
  }

  async function play() {
    if (!audio) return
    await audio.play()
  }

  function pause() {
    if (!audio) return
    audio.pause()
  }

  function stop() {
    if (!audio) {
      currentTimeSec.value = 0
      durationSec.value = 0
      isPlaying.value = false
      return
    }

    audio.pause()
    audio.currentTime = 0
    audio.removeAttribute('src')
    audio.load()

    currentTimeSec.value = 0
    durationSec.value = 0
  }

  function seek(nextTimeSec: number) {
    if (!audio) return

    const safeTime = Math.max(0, Math.min(nextTimeSec, durationSec.value || 0))
    audio.currentTime = safeTime
    currentTimeSec.value = safeTime
  }

  function setVolume(nextVolume: number) {
    const safeVolume = Math.max(0, Math.min(nextVolume, 1))
    volume.value = safeVolume

    if (audio) {
      audio.volume = safeVolume
    }
  }

  return {
    currentTimeSec,
    durationSec,
    isPlaying,
    volume,
    setSource,
    play,
    pause,
    stop,
    seek,
    setVolume,
  }
}
