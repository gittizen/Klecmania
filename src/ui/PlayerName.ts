import { GAME_STORAGE_NS } from '../input/KeyBindings'
import { randomHeroicName } from './HeroicNames'

const STORAGE_KEY = `${GAME_STORAGE_NS}.playerName`

/** Staré výchozí, než přišel hrdinský návrh. Neukládá se znovu. */
export const DEFAULT_PLAYER_NAME = 'Jezdec'

/** Staré losování (Havran_K7Q, „Černý Havran ZEZ“). */
const AUTO_ROLLED_NAME =
  /^(Jezdec|Havran|Komár|Drak|Tygr|Vlk|Sokol|Blesk|Asfalt|Motor|Serpent|Plácek|Klecák|Nord|Stratos)_[A-Z2-9]{3}$| [A-Z0-9]{3}$/

export function isPlaceholderPlayerName(name: string): boolean {
  const trimmed = name.trim()
  if (!trimmed || trimmed === DEFAULT_PLAYER_NAME) return true
  return AUTO_ROLLED_NAME.test(trimmed)
}

/** Nový návrh. Do úložiště se zapíše až po OK. */
export function generatePlayerName(): string {
  return randomHeroicName()
}

export function loadPlayerName(): string | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (!v) return null
    const name = v.trim().slice(0, 18)
    return name || null
  } catch {
    return null
  }
}

/** Uložené vlastní jméno. Jezdec a staré losování se nepočítají. */
export function savedPlayerName(): string | null {
  const existing = loadPlayerName()
  if (!existing || isPlaceholderPlayerName(existing)) return null
  return existing
}

export function savePlayerName(name: string): string {
  const cleaned = name.trim().slice(0, 18)
  const finalName = cleaned || generatePlayerName()
  try {
    localStorage.setItem(STORAGE_KEY, finalName)
  } catch {
    /* private mode */
  }
  return finalName
}

/** Uložené jméno, jinak čerstvý návrh (bez zápisu). */
export function loadOrCreatePlayerName(): string {
  return savedPlayerName() ?? generatePlayerName()
}
