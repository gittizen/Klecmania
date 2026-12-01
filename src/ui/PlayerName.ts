import { GAME_STORAGE_NS } from '../input/KeyBindings'

const STORAGE_KEY = `${GAME_STORAGE_NS}.playerName`

/** Jedno výchozí jméno pro všechny. Vlastní se uloží až po OK. */
export const DEFAULT_PLAYER_NAME = 'Jezdec'

/** Staré losování (Havran_K7Q, „Černý Havran ZEZ“) se vrátí na výchozí. */
const AUTO_ROLLED_NAME =
  /^(Jezdec|Havran|Komár|Drak|Tygr|Vlk|Sokol|Blesk|Asfalt|Motor|Serpent|Plácek|Klecák|Nord|Stratos)_[A-Z2-9]{3}$| [A-Z0-9]{3}$/

export function generatePlayerName(): string {
  return DEFAULT_PLAYER_NAME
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

/** Uložené jméno, nebo jedno výchozí. Losování není. */
export function loadOrCreatePlayerName(): string {
  const existing = loadPlayerName()
  if (existing && !AUTO_ROLLED_NAME.test(existing)) return existing
  return savePlayerName(DEFAULT_PLAYER_NAME)
}
