import { TRACKS } from '../track/TrackDefs'
import { bindLangToggle, langToggleHtml, t } from '../i18n/i18n'
import { bindPatchVoice, primePatchVoice, stopPatchVoice } from './PatchVoice'
import {
  crossfadeWatermark,
  pickWatermarkTrack,
  trackWatermarkHtml,
} from './TrackWatermark'
import { brandLockupHtml } from './Brand'
import { GAME_VERSION_SHORT } from './GameVersion'
import { assetUrl } from './assetUrl'
import { loadAtmosphereSettings, menuArtForTone } from '../render/AtmosphereSettings'

/** Úvodní obrazovka — libovolná klávesa / tap → menu. */
export class Entry {
  private readonly root: HTMLElement
  private onEnter: (() => void) | null = null
  private keyHandler: ((e: KeyboardEvent) => void) | null = null
  private pointerHandler: ((e: PointerEvent) => void) | null = null
  private watermarkTimer: number | null = null
  private watermarkFadeTimer: number | null = null
  /** Poslední 2 watermark tratě — další nesmí být z nich. */
  private recentTrackIds: string[] = []
  private currentTrackId = TRACKS[0]!.id

  constructor(root: HTMLElement) {
    this.root = root
  }

  setOnEnter(cb: () => void): void {
    this.onEnter = cb
  }

  show(): void {
    this.root.classList.add('entry-visible')
    this.recentTrackIds = []
    const first = pickWatermarkTrack()
    this.currentTrackId = first.id
    this.recentTrackIds = [first.id]
    this.render()
    this.startWatermarkRotation()
    this.unbind()
    this.keyHandler = (e) => {
      if ((e.target as HTMLElement | null)?.closest?.('.lang-toggle, .patch-note')) return
      this.enter()
    }
    this.pointerHandler = (e) => {
      if ((e.target as HTMLElement | null)?.closest?.('.lang-toggle, .patch-note')) return
      this.enter()
    }
    window.addEventListener('keydown', this.keyHandler)
    this.root.addEventListener('pointerdown', this.pointerHandler)
  }

  hide(): void {
    this.stopWatermarkRotation()
    this.unbind()
    this.root.classList.remove('entry-visible')
    this.root.innerHTML = ''
  }

  private render(): void {
    stopPatchVoice()
    primePatchVoice()
    const atm = loadAtmosphereSettings()
    const bg =
      atm.tone === 'v032'
        ? `${assetUrl('menu/bg-cesko.jpg')}?v=vesnice`
        : menuArtForTone(atm.tone, atm.calendarPack, atm.warcraftPack).bg
    const def = TRACKS.find((t) => t.id === this.currentTrackId) ?? pickWatermarkTrack()
    this.root.innerHTML = `
      <img class="entry-bg" src="${bg}" alt="" decoding="async" />
      <div class="entry-bg-shade" aria-hidden="true"></div>
      ${trackWatermarkHtml(def)}
      ${langToggleHtml()}
      <div class="patch-note">
        <button type="button" class="patch-note-btn" aria-describedby="patch-note-pop">?</button>
        <div class="patch-note-pop" id="patch-note-pop" role="tooltip">
          <div class="patch-voice" role="group" aria-label="${t('entry.voice')}">
            <button type="button" class="mute-btn mute-btn-ico" data-voice="play" title="${t('entry.voicePlay')}" aria-label="${t('entry.voicePlay')}">
              <svg class="mute-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 10v4h4l5 4V6L7 10H3zm13.5 2a4.5 4.5 0 0 0-2.3-3.9v7.8A4.5 4.5 0 0 0 16.5 12zM14 4.2v2.1a6.9 6.9 0 0 1 0 11.4v2.1A9 9 0 0 0 14 4.2z"/></svg>
            </button>
            <button type="button" class="mute-btn mute-btn-ico" data-voice="pause" title="${t('entry.voicePause')}" aria-label="${t('entry.voicePause')}">
              <svg class="mute-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h3.2v14H7zM13.8 5H17v14h-3.2z"/></svg>
            </button>
            <button type="button" class="mute-btn mute-btn-ico" data-voice="stop" title="${t('entry.voiceStop')}" aria-label="${t('entry.voiceStop')}">
              <svg class="mute-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 7h10v10H7z"/></svg>
            </button>
          </div>
          <p class="patch-note-date">${t('entry.patchDate')}</p>
          <p class="patch-note-title">${t('entry.patchTitle')}</p>
          <p class="patch-note-hello">${t('entry.patchHello')}</p>
          <p class="patch-note-future">${t('entry.patchTale')}</p>
          <p class="patch-note-future">${t('entry.patchTricks')}</p>
          <p class="patch-note-future">${t('entry.patchRandom')}</p>
          <p class="patch-note-future">${t('entry.patchScooter')}</p>
          <p class="patch-note-future">${t('entry.patchRide')}</p>
          <p class="patch-note-future">${t('entry.patchFuture')}</p>
          <p class="patch-note-prefer">${t('entry.patchPrefer')}</p>
        </div>
      </div>
      <div class="entry-shell">
        ${brandLockupHtml({ size: 'entry' })}
        <p class="entry-version">v${GAME_VERSION_SHORT}</p>
        <p class="entry-prompt">${t('entry.prompt')}</p>
      </div>
      <p class="entry-content-warn">${t('entry.contentWarn')}</p>
    `
    bindLangToggle(this.root, () => this.render())
    const note = this.root.querySelector('.patch-note')
    const noteBtn = this.root.querySelector<HTMLButtonElement>('.patch-note-btn')
    noteBtn?.addEventListener('click', (e) => {
      e.preventDefault()
      e.stopPropagation()
      note?.classList.toggle('is-open')
      const open = note?.classList.contains('is-open') ?? false
      noteBtn.setAttribute('aria-expanded', open ? 'true' : 'false')
      if (!open) {
        noteBtn.blur()
        stopPatchVoice()
      }
    })
    const pop = this.root.querySelector('.patch-note-pop')
    if (pop) {
      bindPatchVoice(pop)
    }
  }

  private startWatermarkRotation(): void {
    this.stopWatermarkRotation()
    const holdMs = 8000
    const fadeMs = 2000
    const schedule = () => {
      this.watermarkTimer = window.setTimeout(() => {
        const next = pickWatermarkTrack(this.recentTrackIds.slice(-2))
        this.currentTrackId = next.id
        this.recentTrackIds = [...this.recentTrackIds, next.id].slice(-2)
        const el = this.root.querySelector('.track-watermark')
        if (el) crossfadeWatermark(el, next, fadeMs)
        this.watermarkFadeTimer = window.setTimeout(schedule, fadeMs)
      }, holdMs)
    }
    schedule()
  }

  private stopWatermarkRotation(): void {
    if (this.watermarkTimer !== null) {
      window.clearTimeout(this.watermarkTimer)
      this.watermarkTimer = null
    }
    if (this.watermarkFadeTimer !== null) {
      window.clearTimeout(this.watermarkFadeTimer)
      this.watermarkFadeTimer = null
    }
  }

  private unbind(): void {
    if (this.keyHandler) {
      window.removeEventListener('keydown', this.keyHandler)
      this.keyHandler = null
    }
    if (this.pointerHandler) {
      this.root.removeEventListener('pointerdown', this.pointerHandler)
      this.pointerHandler = null
    }
  }

  private enter(): void {
    this.hide()
    this.onEnter?.()
  }
}
