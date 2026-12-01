/**
 * Pandarie od Wandering Isle po příběhu: Jade Forest, farmy, Krasarang,
 * schody do Kun-Lai, Townlong, Dread Wastes a nakonec Vale.
 */
import {
  buildStoryCourse,
  canyon,
  coast,
  forest,
  highway,
  switchbacks,
  townLoop,
  type StoryZone,
} from './ContinentCourse'

const STORY: StoryZone[] = [
  { name: 'The Wandering Isle', road: 0x6a8a50, ground: 0x7aaa58, sky: 0x88c8e0, fog: 0xc8e4c0, shape: 'roll', length: 640, amp: 1.6, net: 0, bed: 2, vista: 'coast', legs: townLoop(640, -25) },
  { name: 'The Jade Forest', road: 0x3a7848, ground: 0x2a8840, sky: 0x60a8c0, fog: 0xa8d8c0, shape: 'roll', length: 900, amp: 2, net: 0, bed: 4, vista: 'forest', legs: forest(900, -30, 2) },
  { name: 'Valley of the Four Winds', road: 0xc4a858, ground: 0xe0c070, sky: 0xf0d898, fog: 0xe8e0b0, shape: 'plain', length: 860, amp: 0, net: 0, bed: 0, vista: 'hills', legs: highway(860, 40) },
  { name: 'Krasarang Wilds', road: 0x4a6850, ground: 0x3a5848, sky: 0x78a090, fog: 0xb0c8b0, shape: 'plain', length: 780, amp: 0, net: 0, bed: -1.5, vista: 'coast', legs: coast(780, 70) },
  { name: 'Valley of the Four Winds', road: 0xc4a858, ground: 0xe0c070, sky: 0xf0d898, fog: 0xe8e0b0, shape: 'plain', length: 360, amp: 0, net: 0, bed: 0, vista: 'hills', legs: highway(360, -120) },
  { name: 'The Veiled Stair', road: 0x8a9080, ground: 0x9aa090, sky: 0xc0d0d8, fog: 0xe0e8e8, shape: 'roll', length: 520, amp: 2.2, net: 1, bed: 3, vista: 'peaks', legs: canyon(520, -15) },
  { name: 'Kun-Lai Summit', road: 0xd8e4ee, ground: 0xeef4f8, sky: 0xd0e0f4, fog: 0xf4f8fc, shape: 'roll', length: 900, amp: 3, net: 1, bed: -8, vista: 'ice', legs: switchbacks(900, 20) },
  { name: 'Townlong Steppes', road: 0x8a7048, ground: 0xa08050, sky: 0xc0a070, fog: 0xd8c8a0, shape: 'roll', length: 820, amp: 1.8, net: 0, bed: 2, vista: 'hills', legs: highway(820, -55) },
  { name: 'Dread Wastes', road: 0x6a6840, ground: 0x5a5830, sky: 0x889068, fog: 0xc0b888, shape: 'roll', length: 780, amp: 1.6, net: 0, bed: 3, vista: 'mesa', legs: forest(780, 25, 7) },
  { name: 'Vale of Eternal Blossoms', road: 0xc4a060, ground: 0xe8c8a0, sky: 0xf0d8c0, fog: 0xf8e8d0, shape: 'roll', length: 700, amp: 1.4, net: -1, bed: 1, vista: 'forest', legs: townLoop(700, 15) },
]

export type PandariaZone = StoryZone
export const PANDARIA_ZONES = STORY
const LEN = STORY.reduce((sum, zone) => sum + zone.legs.reduce((s, l) => s + l.d, 0), 0)

export function pandariaZoneAt(t: number): PandariaZone {
  const u = Math.min(0.9999, Math.max(0, t))
  let acc = 0
  for (const zone of STORY) {
    acc += zone.legs.reduce((s, l) => s + l.d, 0)
    if (u * LEN <= acc) return zone
  }
  return STORY[STORY.length - 1]!
}

export function pandariaZoneBounds(): { zone: PandariaZone; t0: number; t1: number }[] {
  let acc = 0
  return STORY.map((zone) => {
    const t0 = acc / LEN
    acc += zone.legs.reduce((s, l) => s + l.d, 0)
    return { zone, t0, t1: acc / LEN }
  })
}

export function buildPandariaCourse(): { points: [number, number][]; heights: number[] } {
  return buildStoryCourse(STORY, 24, 0.1)
}
