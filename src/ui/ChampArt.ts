import { assetUrl } from './assetUrl'
import { loadAtmosphereSettings, menuArtForTone, type MenuTone } from '../render/AtmosphereSettings'
import type { DifficultyId } from '../ai/Difficulty'
import type { ChampLeague } from '../race/Championship'
import type { VehicleKind } from '../track/TrackDefs'
import type { VehicleBranch } from '../vehicle/VehicleLook'

/** Cache-bust po výměně menu fotek (jinak prohlížeč drží starý JPG/WebP). */
const ART_V = 'v20'

/**
 * Rezervace (ať se nepřekrývá quick race × šamp):
 * - Setup Jet = menu/tile-jet-start.webp
 * - Domů → Závod = menu/race-klecmania-road.webp
 * - Šamp auto Jet = menu/champ-tile-jet-auto.webp (≠ tile-jet-start)
 * - Šamp auto Liga = menu/champ-tile-league-auto.webp (≠ featured)
 */

/** Menu arty preferují WebP (menší decode); cesta může zůstat s .jpg v kódu. */
function toMenuWebp(path: string): string {
  return path.replace(/\.jpe?g$/i, '.webp')
}

function menuArt(path: string): string {
  return `${assetUrl(toMenuWebp(path))}?${ART_V}`
}

/** Kreslená témata a Classic mají vlastní sadu na dlaždicích kariéry. */
function themeMenu(tone?: MenuTone) {
  const id = tone ?? loadAtmosphereSettings().tone
  if (
    id !== 'asphalt' &&
    id !== 'ice' &&
    id !== 'ember' &&
    id !== 'cesko' &&
    id !== 'klecany' &&
    id !== 'neon' &&
    id !== 'calendar' &&
    id !== 'v032'
  ) {
    return null
  }
  return menuArtForTone(id)
}

/** Horde má vlastní lehké malby. Ostatní tóny se nemění. */
function hordeArt(slot: string): string | null {
  const atm = loadAtmosphereSettings()
  if (atm.tone !== 'moss') return null
  const pack = atm.warcraftPack
  const file =
    pack === 'alliance'
      ? (
          {
            orgrimmar: 'stormwind',
            riders: 'riders',
            forge: 'forge',
            road: 'elwynn',
            warroom: 'warroom',
            board: 'board',
            thunderbluff: 'ironforge',
            wyvern: 'gryphon',
            gates: 'gates',
            undercity: 'harbor',
            cup: 'cup',
            season: 'season',
          } as Record<string, string>
        )[slot]
      : pack === 'warcraft'
        ? (
            {
              orgrimmar: 'azeroth',
              riders: 'riders',
              forge: 'forge',
              road: 'road',
              warroom: 'warroom',
              board: 'board',
              thunderbluff: 'portal',
              wyvern: 'dragon',
              gates: 'gates',
              undercity: 'karazhan',
              cup: 'cup',
              season: 'season',
            } as Record<string, string>
          )[slot]
        : pack === 'horde'
          ? slot
          : undefined
  if (!file) return null
  const prefix = pack === 'alliance' ? 'alliance' : pack === 'warcraft' ? 'warcraft' : 'horde'
  return menuArt(`menu/${prefix}-${file}.jpg`)
}

/** Přednačte URL (decode mimo kritickou cestu renderu). */
export function preloadMenuArts(urls: readonly string[]): void {
  for (const url of urls) {
    if (!url) continue
    const img = new Image()
    img.decoding = 'async'
    img.src = url
    void img.decode?.().catch(() => {})
  }
}

/**
 * Třída v hubu (menu 2 šamp) — unikátní foto podle větve.
 * Klecany + moto → Babeta (ne sportbike s helmou).
 */
export function champClassArt(branch: VehicleBranch, tone: MenuTone = 'klecany'): string {
  const themed = themeMenu(tone)
  if (themed) {
    if (branch === 'moto') return themed.jet
    if (branch === 'monster') return themed.board
    if (branch === 'freestyle') return themed.race
    return themed.bg
  }
  const horde =
    hordeArt(branch === 'moto' ? 'wyvern' : branch === 'monster' ? 'forge' : branch === 'freestyle' ? 'riders' : 'orgrimmar')
  if (horde) return horde
  if (branch === 'moto' && tone === 'klecany') {
    return menuArt('menu/champ-tile-series-moto-klecany.jpg')
  }
  return menuArt(`menu/champ-class-${branch}.jpg`)
}

/** Pit stop — foto aktuálního vozu (starter art). */
export function champPitArt(kind: VehicleKind, branch: VehicleBranch): string {
  return champStarterVehicleArt(kind, branch)
}

/**
 * Jet — start závodu podle větve.
 * Moto = class moto (motorka), ne street-car neon.
 */
export function champJetArt(branch: VehicleBranch): string {
  const themed = themeMenu()
  if (themed) return themed.jet
  const horde = hordeArt('wyvern')
  if (horde) return horde
  return menuArt(`menu/champ-tile-jet-${branch}.jpg`)
}

/**
 * Série — FS board, moto, monster, auto.
 * Klecany + moto → Babeta (lokální motiv).
 */
export function champSeriesArt(branch: VehicleBranch, tone: MenuTone = 'klecany'): string {
  const themed = themeMenu(tone)
  if (themed) return branch === 'monster' ? themed.board : themed.race
  const horde = hordeArt(branch === 'monster' ? 'forge' : branch === 'moto' ? 'wyvern' : 'riders')
  if (horde) return horde
  if (branch === 'moto' && tone === 'klecany') {
    return menuArt('menu/champ-tile-series-moto-klecany.jpg')
  }
  return menuArt(`menu/champ-tile-series-${branch}.jpg`)
}

/** Liga — velikost ceny, motiv větve (legacy / brief). */
export function champLeagueArt(branch: VehicleBranch): string {
  const themed = themeMenu()
  if (themed) return themed.settings
  const horde = hordeArt(branch === 'moto' ? 'wyvern' : branch === 'monster' ? 'forge' : 'thunderbluff')
  if (horde) return horde
  return menuArt(`menu/champ-tile-league-${branch}.jpg`)
}

/** Cena (baby / small / grand) — unikátní art pro výběr. */
export function champCenaArt(league: ChampLeague): string {
  const themed = themeMenu()
  if (themed) return league === 'grand' ? themed.jet : league === 'small' ? themed.board : themed.garage
  const horde = hordeArt(league === 'grand' ? 'thunderbluff' : league === 'small' ? 'cup' : 'undercity')
  if (horde) return horde
  return menuArt(`menu/champ-tile-cena-${league}.jpg`)
}

/** Sezóna + kalendář — sdílený art. */
export function champSeasonArt(): string {
  const themed = themeMenu()
  if (themed) return themed.bg
  const horde = hordeArt('season')
  if (horde) return horde
  return menuArt('menu/champ-tile-season.jpg')
}

/**
 * Žebříček kariéry + menu 1 leaderboard.
 * Klecany: starší board (prev), odlehčený jako ostatní tone arty.
 */
export function champStandingsArt(tone: MenuTone = 'klecany'): string {
  const themed = themeMenu(tone)
  if (themed) return themed.board
  const horde = hordeArt('board')
  if (horde) return horde
  if (tone === 'klecany') {
    return menuArt('menu/board-klecany-prev.jpg')
  }
  return menuArt('menu/champ-tile-standings.jpg')
}

/**
 * Startovní koupě — foto podle konkrétního vozu (levnější / dražší půlka Jet).
 * Fallback = jet větve.
 */
const STARTER_VEHICLE_ART: Partial<Record<VehicleKind, string>> = {
  limo: 'menu/champ-starter-limo.jpg',
  street: 'menu/champ-starter-street.jpg',
  formula: 'menu/champ-starter-formula.jpg',
  cabrio: 'menu/champ-starter-cabrio.jpg',
  kroska: 'menu/champ-starter-kroska.jpg',
  enduro: 'menu/champ-starter-enduro.jpg',
  moto: 'menu/champ-starter-moto.jpg',
  naked: 'menu/champ-starter-naked.jpg',
  tank: 'menu/champ-starter-tank.jpg',
  truck: 'menu/champ-starter-truck.jpg',
  monster: 'menu/champ-starter-monster.jpg',
  buggy: 'menu/champ-starter-buggy.jpg',
  skate: 'menu/champ-starter-skate.jpg',
  bike: 'menu/champ-starter-bike.jpg',
  skates: 'menu/champ-starter-skates.jpg',
  scooter: 'menu/champ-starter-scooter.jpg',
}

export function champStarterVehicleArt(kind: VehicleKind, branch: VehicleBranch): string {
  const themed = themeMenu()
  if (themed) return themed.garage
  const path = STARTER_VEHICLE_ART[kind]
  return path ? menuArt(path) : champJetArt(branch)
}

/** Briefing / pohár — Jet+Série+Liga podle větve (+ tone pro Klecany Babeta). */
export function champBriefArt(
  branch: VehicleBranch = 'auto',
  tone: MenuTone = 'klecany',
): {
  jet: string
  pitFallback: string
  series: string
  classes: string
  featured: string
  league: string
  cup: string
  season: string
  standings: string
} {
  const themed = themeMenu(tone)
  if (themed) {
    return {
      jet: themed.jet,
      pitFallback: themed.garage,
      series: themed.race,
      classes: themed.tracks,
      featured: themed.bg,
      league: themed.settings,
      cup: themed.multi,
      season: themed.bg,
      standings: themed.board,
    }
  }
  const horde = hordeArt('thunderbluff')
  if (horde) {
    return {
      jet: hordeArt('wyvern')!,
      pitFallback: hordeArt('forge')!,
      series: hordeArt('riders')!,
      classes: hordeArt('road')!,
      featured: hordeArt('thunderbluff')!,
      league: hordeArt('orgrimmar')!,
      cup: hordeArt('cup')!,
      season: hordeArt('season')!,
      standings: hordeArt('board')!,
    }
  }
  return {
    jet: champJetArt(branch),
    pitFallback: menuArt(`menu/champ-pit-${branch}.jpg`),
    series: champSeriesArt(branch, tone),
    classes: menuArt('menu/champ-tile-classes.jpg'),
    featured: menuArt('menu/champ-tile-featured.jpg'),
    league: champLeagueArt(branch),
    cup: menuArt('menu/tile-championship-cup.jpg'),
    season: champSeasonArt(),
    standings: champStandingsArt(tone),
  }
}

/**
 * Obtížnost začátečník → expert:
 * moss (klid) → ice (lehčí) → road (střed) → ember (těžké) → neon (expert)
 */
export function difficultyArt(id: DifficultyId): string {
  return menuArt(`menu/diff-${id}.jpg`)
}
