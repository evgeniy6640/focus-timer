const TIMER_COMPLETED_SOUND_URL = `${import.meta.env.BASE_URL}sounds/finish.mp3`

let timerCompletedAudio: HTMLAudioElement | null = null

function getTimerCompletedAudio() {
  if (typeof Audio === 'undefined') return null

  if (!timerCompletedAudio) {
    timerCompletedAudio = new Audio(TIMER_COMPLETED_SOUND_URL)
    timerCompletedAudio.preload = 'auto'
  }

  return timerCompletedAudio
}

export function prepareTimerCompletedSound() {
  const audio = getTimerCompletedAudio()

  if (!audio) return

  audio.load()
}

export async function playTimerCompletedSound() {
  const audio = getTimerCompletedAudio()

  if (!audio) return

  try {
    audio.pause()
    audio.currentTime = 0
    await audio.play()
  } catch (error) {
    console.error('Failed to play timer completion sound:', error)
  }
}
