import { assetUrl } from './assetUrl'
import { getLocale, type Locale } from '../i18n/i18n'

/** Náčelník: jeden hlas, hluboko, bez druhého mluvčího. */
const SRC: Record<Locale, string> = {
  cs: `${assetUrl('voice/patch-cs.wav')}?v=36`,
  en: `${assetUrl('voice/patch-en.wav')}?v=14`,
}

let audio: HTMLAudioElement | null = null

function clip(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio()
    audio.preload = 'auto'
  }
  const locale = getLocale()
  const src = SRC[locale]
  if (audio.dataset.src !== src) {
    audio.pause()
    audio.currentTime = 0
    audio.src = src
    audio.dataset.src = src
    audio.dataset.locale = locale
    audio.load()
  }
  return audio
}

/** Nahrávku stáhni hned při startu, ať první klepnutí nečeká. */
export function primePatchVoice(): void {
  if (typeof Audio === 'undefined') return
  clip()
}

export function stopPatchVoice(): void {
  if (!audio) return
  audio.pause()
  audio.currentTime = 0
}

export function bindPatchVoice(root: ParentNode): void {
  primePatchVoice()
  root.querySelectorAll<HTMLButtonElement>('[data-voice]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault()
      e.stopPropagation()
      const act = btn.dataset.voice
      const a = clip()
      if (act === 'stop') {
        stopPatchVoice()
        return
      }
      if (act === 'pause') {
        if (!a.paused && !a.ended) a.pause()
        return
      }
      if (!a.paused && !a.ended) return
      if (a.ended) a.currentTime = 0
      void a.play()
    })
  })
}
