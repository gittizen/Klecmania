/**
 * Kalimdor podle hranic a postupu hordy.
 * Cesta v zóně je silnice: rovinka, odbočka, pobřeží, les nebo vracáky.
 * Sklon na krajích zóny je nula.
 *
 * bed = okolní zem vůči silnici. Kladné = pod terénem, záporné = na hřebeni.
 */
import {
  buildStoryCourse,
  canyon,
  coast,
  excursion,
  forest,
  highway,
  switchbacks,
  townLoop,
  type StoryLeg,
  type StoryZone,
  type VistaKind,
} from './ContinentCourse'

export type KalimdorLeg = StoryLeg

export type KalimdorZone = StoryZone

type Spec = {
  name: string
  road: number
  ground: number
  sky: number
  fog: number
  shape: 'plain' | 'roll' | 'canyon'
  length: number
  amp: number
  net: number
  bed: number
  vista: VistaKind
  legs: StoryLeg[]
}

const STORY: Spec[] = [
  { name: 'Durotar', road: 0x8a4030, ground: 0xc45a32, sky: 0xe07040, fog: 0xd09070, shape: 'roll', length: 780, amp: 2.2, net: 0, bed: 6, vista: 'mesa', legs: coast(780, -12) },
  { name: 'The Barrens', road: 0xc4a05a, ground: 0xe0c070, sky: 0xf0d090, fog: 0xe8d8a0, shape: 'plain', length: 980, amp: 0, net: 0, bed: 0, vista: 'hills', legs: highway(980, -10) },
  { name: 'Dustwallow Marsh', road: 0x5a5040, ground: 0x6a6840, sky: 0x8a9070, fog: 0xb0b090, shape: 'plain', length: 720, amp: 0, net: 0, bed: -1.2, vista: 'coast', legs: excursion(720, 8) },
  { name: 'The Barrens', road: 0xc4a05a, ground: 0xe0c070, sky: 0xf0d090, fog: 0xe8d8a0, shape: 'plain', length: 520, amp: 0, net: 0, bed: 0, vista: 'hills', legs: highway(520, -14) },
  { name: 'Mulgore', road: 0x6a8a48, ground: 0x7aaa50, sky: 0x88c060, fog: 0xc8e0a0, shape: 'roll', length: 760, amp: 1.8, net: 0, bed: 5, vista: 'mesa', legs: excursion(760, 10) },
  { name: 'The Barrens', road: 0xc4a05a, ground: 0xe0c070, sky: 0xf0d090, fog: 0xe8d8a0, shape: 'plain', length: 480, amp: 0, net: 0, bed: 0, vista: 'hills', legs: highway(480, -8) },
  { name: 'Ashenvale', road: 0x3a5848, ground: 0x2a6840, sky: 0x406080, fog: 0x90a8b0, shape: 'roll', length: 700, amp: 2, net: 0, bed: 4, vista: 'forest', legs: forest(700, -8, 1) },
  { name: 'Darkshore', road: 0x3a4550, ground: 0x2a3848, sky: 0x304858, fog: 0x8098a8, shape: 'roll', length: 680, amp: 1.4, net: 0, bed: -2.2, vista: 'coast', legs: coast(680, 16) },
  { name: 'Ashenvale', road: 0x3a5848, ground: 0x2a6840, sky: 0x406080, fog: 0x90a8b0, shape: 'roll', length: 420, amp: 1.2, net: 0, bed: 4, vista: 'forest', legs: forest(420, 6, 2) },
  { name: 'Felwood', road: 0x3a5830, ground: 0x4a7030, sky: 0x607040, fog: 0x90a870, shape: 'roll', length: 680, amp: 2.2, net: 0, bed: 5, vista: 'forest', legs: forest(680, -6, 4) },
  { name: 'Moonglade', road: 0x6a9080, ground: 0x88b0a0, sky: 0xa0c8d0, fog: 0xd0e8e8, shape: 'roll', length: 640, amp: 1.1, net: 0, bed: 2, vista: 'forest', legs: townLoop(640, 12) },
  { name: 'Winterspring', road: 0xc8d0d8, ground: 0xe0e8f0, sky: 0xd0e0f0, fog: 0xf0f4f8, shape: 'roll', length: 860, amp: 3.2, net: 1, bed: -7, vista: 'ice', legs: switchbacks(860, 8) },
  { name: 'Azshara', road: 0x4080a0, ground: 0x50a0b0, sky: 0x60b0d8, fog: 0xb0d8e8, shape: 'roll', length: 700, amp: 2.4, net: -1, bed: -4, vista: 'coast', legs: coast(700, 18) },
  { name: 'Ashenvale', road: 0x3a5848, ground: 0x2a6840, sky: 0x406080, fog: 0x90a8b0, shape: 'roll', length: 520, amp: 1.4, net: 0, bed: 4, vista: 'forest', legs: excursion(520, -8) },
  { name: 'The Barrens', road: 0xc4a05a, ground: 0xe0c070, sky: 0xf0d090, fog: 0xe8d8a0, shape: 'plain', length: 500, amp: 0, net: 0, bed: 0, vista: 'hills', legs: highway(500, -6) },
  { name: 'Stonetalon Mountains', road: 0x6a6058, ground: 0x5a5048, sky: 0x8890a0, fog: 0xb0b8c0, shape: 'roll', length: 880, amp: 3.4, net: 1, bed: -8, vista: 'peaks', legs: switchbacks(880, -8) },
  { name: 'Desolace', road: 0x7a7870, ground: 0x8a8880, sky: 0xa0a098, fog: 0xc8c8c0, shape: 'roll', length: 700, amp: 2.4, net: 0, bed: 8, vista: 'mesa', legs: canyon(700, -10) },
  { name: 'Feralas', road: 0x2a6840, ground: 0x1a5830, sky: 0x308050, fog: 0x80c090, shape: 'roll', length: 740, amp: 2.8, net: 0, bed: 7, vista: 'forest', legs: forest(740, -8, 6) },
  { name: 'Thousand Needles', road: 0xa08060, ground: 0xc09060, sky: 0xe0b080, fog: 0xd0c0a0, shape: 'canyon', length: 820, amp: 4, net: -1, bed: 16, vista: 'spires', legs: canyon(820, 12) },
  { name: 'Tanaris', road: 0xe0c080, ground: 0xf0d890, sky: 0xf8e0a0, fog: 0xf0e0b0, shape: 'roll', length: 760, amp: 2.2, net: 0, bed: -3, vista: 'mesa', legs: highway(760, -12) },
  { name: "Un'Goro Crater", road: 0x3a8a48, ground: 0x40a050, sky: 0x60c070, fog: 0xa0e0a0, shape: 'canyon', length: 700, amp: 3.2, net: -1, bed: 11, vista: 'forest', legs: townLoop(700, 14) },
  { name: 'Silithus', road: 0xc8b080, ground: 0xd8c090, sky: 0xe0d0a0, fog: 0xe8dcc0, shape: 'roll', length: 640, amp: 1.6, net: 0, bed: 1, vista: 'mesa', legs: highway(640, -8) },
]

export const KALIMDOR_ZONES: KalimdorZone[] = STORY

const KALIMDOR_LENGTH = KALIMDOR_ZONES.reduce((sum, zone) => sum + zone.legs.reduce((s, l) => s + l.d, 0), 0)

export function kalimdorZoneAt(t: number): KalimdorZone {
  const u = Math.min(0.9999, Math.max(0, t))
  let acc = 0
  for (const zone of KALIMDOR_ZONES) {
    acc += zone.legs.reduce((s, l) => s + l.d, 0)
    if (u * KALIMDOR_LENGTH <= acc) return zone
  }
  return KALIMDOR_ZONES[KALIMDOR_ZONES.length - 1]!
}

export function kalimdorZoneBounds(): { zone: KalimdorZone; t0: number; t1: number }[] {
  let acc = 0
  return KALIMDOR_ZONES.map((zone) => {
    const t0 = acc / KALIMDOR_LENGTH
    acc += zone.legs.reduce((s, l) => s + l.d, 0)
    return { zone, t0, t1: acc / KALIMDOR_LENGTH }
  })
}

export function buildKalimdorCourse(): { points: [number, number][]; heights: number[] } {
  return buildStoryCourse(KALIMDOR_ZONES, 24, 0.35)
}
