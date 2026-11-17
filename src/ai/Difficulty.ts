export type DifficultyId = 'superEasy' | 'easy' | 'normal' | 'hard' | 'superHard'

export type DifficultyDef = {
  id: DifficultyId
  label: string
  blurb: string
  /** 1 = střední */
  speedScale: number
}

/**
 * Tempo AI vůči střední. Strop = katalogové max vozidla (AiDriver hardCap),
 * takže těžké stupně netlačí nad fyziku peklostroje — jen častěji jezdí blízko stropu.
 * Super těžká dřív ~1.69 často narazila do capu a splývala s těžkou.
 */
export const DIFFICULTIES: DifficultyDef[] = [
  {
    id: 'superEasy',
    label: 'Super lehká',
    blurb: '',
    speedScale: 0.7,
  },
  {
    id: 'easy',
    label: 'Lehká',
    blurb: '',
    speedScale: 0.85,
  },
  {
    id: 'normal',
    label: 'Střední',
    blurb: '',
    speedScale: 1,
  },
  {
    id: 'hard',
    label: 'Těžká',
    blurb: '',
    speedScale: 1.15,
  },
  {
    id: 'superHard',
    label: 'Super těžká',
    blurb: '',
    speedScale: 1.3,
  },
]

export function getDifficulty(id: string): DifficultyDef {
  return DIFFICULTIES.find((d) => d.id === id) ?? DIFFICULTIES[2]!
}
