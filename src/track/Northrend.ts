/**
 * Northrend od vylodění v Borean Tundra po Icecrown.
 * Mezi zónami jen tam, kde spolu sousedí. Vracáky až ve Storm Peaks.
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
  { name: 'Borean Tundra', road: 0x8aa0b0, ground: 0xb0c8d0, sky: 0xc8d8e8, fog: 0xe0eaf2, shape: 'plain', length: 860, amp: 0, net: 0, bed: -1, vista: 'ice', legs: highway(860, 15) },
  { name: 'Dragonblight', road: 0x9a8878, ground: 0xb0a090, sky: 0xc8b8a8, fog: 0xe0d4c4, shape: 'roll', length: 820, amp: 1.4, net: 0, bed: 1, vista: 'hills', legs: highway(820, 35) },
  { name: 'Grizzly Hills', road: 0x4a5838, ground: 0x5a6840, sky: 0x809088, fog: 0xb8c8b0, shape: 'roll', length: 760, amp: 2.2, net: 0, bed: 5, vista: 'forest', legs: forest(760, 28, 2) },
  { name: 'Howling Fjord', road: 0x5a6878, ground: 0x4a5870, sky: 0x7898b0, fog: 0xb0c8d8, shape: 'roll', length: 780, amp: 2.4, net: 0, bed: -6, vista: 'coast', legs: coast(780, 55) },
  { name: 'Grizzly Hills', road: 0x4a5838, ground: 0x5a6840, sky: 0x809088, fog: 0xb8c8b0, shape: 'roll', length: 320, amp: 1.4, net: 0, bed: 5, vista: 'forest', legs: highway(320, -150) },
  { name: "Zul'Drak", road: 0x6a4048, ground: 0x5a3840, sky: 0x887080, fog: 0xb098a0, shape: 'roll', length: 760, amp: 2, net: 0, bed: 4, vista: 'spires', legs: canyon(760, -20) },
  { name: 'Dragonblight', road: 0x9a8878, ground: 0xb0a090, sky: 0xc8b8a8, fog: 0xe0d4c4, shape: 'roll', length: 300, amp: 1, net: 0, bed: 1, vista: 'hills', legs: highway(300, -70) },
  { name: 'Borean Tundra', road: 0x8aa0b0, ground: 0xb0c8d0, sky: 0xc8d8e8, fog: 0xe0eaf2, shape: 'plain', length: 360, amp: 0, net: 0, bed: -1, vista: 'ice', legs: highway(360, -40) },
  { name: 'Sholazar Basin', road: 0x3a8850, ground: 0x48a060, sky: 0x70c090, fog: 0xb0e0c0, shape: 'roll', length: 780, amp: 1.8, net: 0, bed: 6, vista: 'forest', legs: townLoop(780, 50) },
  { name: 'The Storm Peaks', road: 0xd0dce8, ground: 0xe8f0f6, sky: 0xd8e4f4, fog: 0xf2f6fa, shape: 'roll', length: 900, amp: 3.2, net: 1, bed: -9, vista: 'ice', legs: switchbacks(900, -15) },
  { name: 'Crystalsong Forest', road: 0x8a78b0, ground: 0xb0a0d0, sky: 0xc0b8e8, fog: 0xe0d8f4, shape: 'roll', length: 620, amp: 1.6, net: 0, bed: 2, vista: 'forest', legs: forest(620, 40, 5) },
  { name: 'Icecrown', road: 0xb8c4d0, ground: 0xd0d8e4, sky: 0xc8d4e4, fog: 0xe8eef6, shape: 'roll', length: 860, amp: 2.4, net: 0, bed: -5, vista: 'peaks', legs: switchbacks(860, 10) },
]

export type NorthrendZone = StoryZone
export const NORTHREND_ZONES = STORY
const LEN = STORY.reduce((sum, zone) => sum + zone.legs.reduce((s, l) => s + l.d, 0), 0)

export function northrendZoneAt(t: number): NorthrendZone {
  const u = Math.min(0.9999, Math.max(0, t))
  let acc = 0
  for (const zone of STORY) {
    acc += zone.legs.reduce((s, l) => s + l.d, 0)
    if (u * LEN <= acc) return zone
  }
  return STORY[STORY.length - 1]!
}

export function northrendZoneBounds(): { zone: NorthrendZone; t0: number; t1: number }[] {
  let acc = 0
  return STORY.map((zone) => {
    const t0 = acc / LEN
    acc += zone.legs.reduce((s, l) => s + l.d, 0)
    return { zone, t0, t1: acc / LEN }
  })
}

export function buildNorthrendCourse(): { points: [number, number][]; heights: number[] } {
  return buildStoryCourse(STORY, 24, 0.55)
}
