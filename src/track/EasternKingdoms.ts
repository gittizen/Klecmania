/**
 * Východní Království. Start v Elwynn, dál jen přes skutečné hranice.
 * Silnice se stáčí s mapou, v horách se vrací vracáky.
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
} from './ContinentCourse'

export type EasternLeg = StoryLeg
export type EasternZone = StoryZone

const STORY: StoryZone[] = [
  { name: 'Elwynn Forest', road: 0x6a7a40, ground: 0x7aaa48, sky: 0x88c8e8, fog: 0xc8e0b0, shape: 'roll', length: 820, amp: 1.8, net: 0, bed: 2, vista: 'forest', legs: forest(820, -10, 1) },
  { name: 'Westfall', road: 0xc4a060, ground: 0xd4b070, sky: 0xe0c890, fog: 0xe8d8b0, shape: 'plain', length: 740, amp: 0, net: 0, bed: -1.6, vista: 'coast', legs: excursion(740, 12) },
  { name: 'Duskwood', road: 0x3a4038, ground: 0x2a3028, sky: 0x404858, fog: 0x687078, shape: 'roll', length: 700, amp: 2, net: 0, bed: 5, vista: 'forest', legs: forest(700, 10, 3) },
  { name: 'Stranglethorn Vale', road: 0x3a6840, ground: 0x2a5830, sky: 0x70a860, fog: 0xa0c890, shape: 'roll', length: 800, amp: 2.2, net: 0, bed: 4, vista: 'forest', legs: coast(800, 14) },
  { name: 'Duskwood', road: 0x3a4038, ground: 0x2a3028, sky: 0x404858, fog: 0x687078, shape: 'roll', length: 560, amp: 1.2, net: 0, bed: 5, vista: 'forest', legs: excursion(560, -8) },
  { name: 'Redridge Mountains', road: 0x8a4038, ground: 0xa05040, sky: 0xc08060, fog: 0xd0a090, shape: 'roll', length: 820, amp: 2.4, net: 0, bed: 7, vista: 'peaks', legs: switchbacks(820, 8) },
  { name: 'Burning Steppes', road: 0x4a3028, ground: 0x3a2418, sky: 0x604030, fog: 0x886050, shape: 'roll', length: 640, amp: 2, net: 0, bed: 2, vista: 'mesa', legs: highway(640, -12) },
  { name: 'Searing Gorge', road: 0x8a5840, ground: 0xa06848, sky: 0xc08050, fog: 0xd0a080, shape: 'canyon', length: 680, amp: 3.2, net: 0, bed: 12, vista: 'spires', legs: canyon(680, 12) },
  { name: 'Badlands', road: 0xc49858, ground: 0xd4a868, sky: 0xe0c090, fog: 0xe8d0a8, shape: 'roll', length: 660, amp: 1.6, net: 0, bed: -2, vista: 'mesa', legs: highway(660, -10) },
  { name: 'Loch Modan', road: 0x6a7870, ground: 0x5a8878, sky: 0x90b0c0, fog: 0xc0d0d8, shape: 'roll', length: 720, amp: 1.8, net: 0, bed: -3, vista: 'coast', legs: townLoop(720, 10) },
  { name: 'Dun Morogh', road: 0xd0d8e0, ground: 0xe8eef4, sky: 0xd0e4f4, fog: 0xeef4f8, shape: 'roll', length: 840, amp: 2.6, net: 1, bed: -7, vista: 'ice', legs: switchbacks(840, -8) },
  { name: 'Loch Modan', road: 0x6a7870, ground: 0x5a8878, sky: 0x90b0c0, fog: 0xc0d0d8, shape: 'roll', length: 520, amp: 1, net: 0, bed: -3, vista: 'coast', legs: excursion(520, 8) },
  { name: 'Wetlands', road: 0x4a5848, ground: 0x3a4838, sky: 0x809088, fog: 0xb0c0b0, shape: 'plain', length: 640, amp: 0, net: 0, bed: -1.4, vista: 'coast', legs: coast(640, 12) },
  { name: 'Arathi Highlands', road: 0x6a7848, ground: 0x8a9058, sky: 0xa0c0d0, fog: 0xd0e0c8, shape: 'roll', length: 700, amp: 2.2, net: 0, bed: -5, vista: 'peaks', legs: highway(700, -10) },
  { name: 'Hillsbrad Foothills', road: 0x7a6848, ground: 0x8a7850, sky: 0xc0b090, fog: 0xd8d0b0, shape: 'roll', length: 600, amp: 1.6, net: 0, bed: 2, vista: 'hills', legs: highway(600, 14) },
  { name: 'Silverpine Forest', road: 0x4a5850, ground: 0x3a4840, sky: 0x708088, fog: 0xa0b0b0, shape: 'roll', length: 620, amp: 1.8, net: 0, bed: 4, vista: 'forest', legs: forest(620, 8, 5) },
  { name: 'Tirisfal Glades', road: 0x4a5840, ground: 0x3a4030, sky: 0x607060, fog: 0x98a888, shape: 'roll', length: 680, amp: 1.4, net: 0, bed: 1, vista: 'forest', legs: townLoop(680, -8) },
  { name: 'Silverpine Forest', road: 0x4a5850, ground: 0x3a4840, sky: 0x708088, fog: 0xa0b0b0, shape: 'roll', length: 500, amp: 1, net: 0, bed: 4, vista: 'forest', legs: excursion(500, 10) },
  { name: 'Hillsbrad Foothills', road: 0x7a6848, ground: 0x8a7850, sky: 0xc0b090, fog: 0xd8d0b0, shape: 'roll', length: 420, amp: 1, net: 0, bed: 2, vista: 'hills', legs: highway(420, -12) },
  { name: 'Alterac Mountains', road: 0x8a9098, ground: 0xa0a8b0, sky: 0xb0c0d0, fog: 0xd8e0e8, shape: 'roll', length: 860, amp: 2.8, net: 0, bed: -8, vista: 'peaks', legs: switchbacks(860, 6) },
  { name: 'Western Plaguelands', road: 0x6a6840, ground: 0x7a7050, sky: 0x989070, fog: 0xc8c8a0, shape: 'roll', length: 640, amp: 2, net: 0, bed: 4, vista: 'hills', legs: highway(640, 10) },
  { name: 'Eastern Plaguelands', road: 0x5a6848, ground: 0x6a7858, sky: 0x88a090, fog: 0xb8c8a8, shape: 'roll', length: 700, amp: 2.2, net: 0, bed: 5, vista: 'forest', legs: forest(700, 8, 8) },
  { name: 'The Hinterlands', road: 0x4a7840, ground: 0x5a8848, sky: 0x80b070, fog: 0xc0e0a8, shape: 'roll', length: 640, amp: 2.4, net: -1, bed: 6, vista: 'forest', legs: forest(640, -8, 2) },
]

export const EASTERN_ZONES: EasternZone[] = STORY

const EASTERN_LENGTH = EASTERN_ZONES.reduce((sum, zone) => sum + zone.legs.reduce((s, l) => s + l.d, 0), 0)

export function easternZoneAt(t: number): EasternZone {
  const u = Math.min(0.9999, Math.max(0, t))
  let acc = 0
  for (const zone of EASTERN_ZONES) {
    acc += zone.legs.reduce((s, l) => s + l.d, 0)
    if (u * EASTERN_LENGTH <= acc) return zone
  }
  return EASTERN_ZONES[EASTERN_ZONES.length - 1]!
}

export function easternZoneBounds(): { zone: EasternZone; t0: number; t1: number }[] {
  let acc = 0
  return EASTERN_ZONES.map((zone) => {
    const t0 = acc / EASTERN_LENGTH
    acc += zone.legs.reduce((s, l) => s + l.d, 0)
    return { zone, t0, t1: acc / EASTERN_LENGTH }
  })
}

export function buildEasternCourse(): { points: [number, number][]; heights: number[] } {
  return buildStoryCourse(EASTERN_ZONES, 24, -0.45)
}
