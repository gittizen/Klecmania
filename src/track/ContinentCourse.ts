/**
 * Silnice přes kontinent: rovinky, jedna odbočka, oblouk pobřeží,
 * lesní proplétání a horské vracáky. Ne hřeben „zatáčka sem a tam“.
 * Poloměr oblouku drží nad ~58 m, ať se auto nezarývá do kraje asfaltu.
 */
export type StoryLeg = { d: number; turn: number }

export type VistaKind = 'peaks' | 'hills' | 'mesa' | 'forest' | 'spires' | 'coast' | 'ice'

export type StoryZone = {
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

const DEG = Math.PI / 180
const MIN_R = 58

function clampTurn(d: number, turn: number): number {
  const max = d / MIN_R
  return Math.max(-max, Math.min(max, turn))
}

function fit(parts: { d: number; turn: number }[]): StoryLeg[] {
  const out = parts.filter((p) => p.d > 8).map((p) => ({ d: p.d, turn: clampTurn(p.d, p.turn) }))
  return out.length ? out : [{ d: 80, turn: 0 }]
}

/** Rovinka, jedna odbočka o `aimDeg`, zase rovinka. */
export function highway(length: number, aimDeg: number): StoryLeg[] {
  const aim = aimDeg * DEG
  const bend = Math.min(length * 0.42, Math.max(100, Math.abs(aim) * MIN_R))
  const rest = Math.max(40, length - bend)
  return fit([
    { d: rest * 0.58, turn: 0 },
    { d: bend, turn: aim },
    { d: rest * 0.42, turn: 0 },
  ])
}

/** Pobřeží: pořád stejný směr, oblouk se jen stupňuje. */
export function coast(length: number, aimDeg: number): StoryLeg[] {
  const aim = aimDeg * DEG
  const w = [0.45, 1.15, 0.7]
  const sum = w[0]! + w[1]! + w[2]!
  const cuts = [0.34, 0.4, 0.26]
  return fit(cuts.map((c, i) => ({ d: length * c, turn: aim * (w[i]! / sum) })))
}

/** Les: silnice uhýbá mezi stromy, ale pořád někam vede. */
export function forest(length: number, aimDeg: number, salt: number): StoryLeg[] {
  const n = 5
  const d = length / n
  const weave = Math.min(48 * DEG, (d / MIN_R) * 0.8)
  const signs = [1, -1, 0.65, -1, 0.35]
  const raw = signs.map((s, i) => s * weave * (0.75 + ((salt + i * 3) % 5) * 0.08))
  const extra = raw.reduce((a, b) => a + b, 0)
  raw[2] = (raw[2] ?? 0) - extra + aimDeg * DEG
  return fit(raw.map((turn) => ({ d, turn })))
}

/** Hory: dva vracáky. Cesta se vrátí po svahu a vyjede stejným směrem. */
export function switchbacks(length: number, aimDeg: number): StoryLeg[] {
  const turn = 150 * DEG
  const hair = Math.abs(turn) * 100
  if (length < hair * 2 + 180) return highway(length, aimDeg)
  const straight = (length - hair * 2) / 3
  return fit([
    { d: straight, turn: 0 },
    { d: hair, turn },
    { d: straight, turn: 0 },
    { d: hair, turn: -turn },
    { d: straight, turn: aimDeg * DEG },
  ])
}

/** Odbočka kolmo ven, souběžný návrat o 300 m vedle a zase původní směr. */
export function excursion(length: number, aimDeg: number): StoryLeg[] {
  const d90 = (Math.PI / 2) * 140
  const dU = Math.PI * 160
  if (length < d90 * 2 + dU + 200) return highway(length, aimDeg)
  const side = Math.min(240, (length - d90 * 2 - dU) * 0.42)
  const rest = length - d90 * 2 - dU - side * 2
  return fit([
    { d: Math.max(50, rest * 0.35), turn: 0 },
    { d: d90, turn: Math.PI / 2 },
    { d: side, turn: 0 },
    { d: dU, turn: -Math.PI },
    { d: side, turn: 0 },
    { d: d90, turn: Math.PI / 2 },
    { d: Math.max(50, rest * 0.65), turn: aimDeg * DEG },
  ])
}

/**
 * Jezero nebo kráter: oblouk ven a zase zpátky na stejný směr.
 * Neuzavírá se, takže se silnice nepotká sama se sebou.
 */
export function townLoop(length: number, aimDeg: number): StoryLeg[] {
  const sweep = 75 * DEG
  const dSweep = sweep * 140
  if (length < dSweep * 2 + 120) return highway(length, aimDeg)
  const rest = length - dSweep * 2
  return fit([
    { d: rest * 0.34, turn: 0 },
    { d: dSweep, turn: sweep },
    { d: dSweep, turn: -sweep },
    { d: rest * 0.66, turn: aimDeg * DEG },
  ])
}

/** Kaňon: dva dlouhé záhyby řeky, ne chvění. */
export function canyon(length: number, aimDeg: number): StoryLeg[] {
  const cuts = [0.2, 0.3, 0.16, 0.34]
  const ds = cuts.map((c) => length * c)
  const bend = Math.min(70 * DEG, ds[1]! / MIN_R)
  const hook = Math.min(48 * DEG, ds[3]! / MIN_R)
  const aim = aimDeg * DEG
  const last = aim - (bend * 0.25 + bend - hook)
  return fit([
    { d: ds[0]!, turn: bend * 0.25 },
    { d: ds[1]!, turn: bend },
    { d: ds[2]!, turn: -hook * 0.35 },
    { d: ds[3]!, turn: last },
  ])
}

export function buildStoryCourse(
  zones: StoryZone[],
  step = 24,
  heading0 = 0.2,
): { points: [number, number][]; heights: number[] } {
  const points: [number, number][] = []
  const heights: number[] = []
  let x = 0
  let z = 0
  let heading = heading0
  let h = 16
  points.push([0, 0])
  heights.push(h)
  for (const zone of zones) {
    const startH = h
    let local = 0
    const span = zone.legs.reduce((s, leg) => s + leg.d, 0) || zone.length
    for (const leg of zone.legs) {
      const n = Math.max(1, Math.round(leg.d / step))
      const ds = leg.d / n
      const dh = leg.turn / n
      for (let i = 0; i < n; i++) {
        heading += dh
        x += Math.sin(heading) * ds
        z += Math.cos(heading) * ds
        local += ds
        const u = Math.min(1, local / span)
        const ease = u * u * (3 - 2 * u)
        let wave = 0
        if (zone.shape === 'roll') wave = (1 - Math.cos(u * Math.PI * 2)) * 0.5 * zone.amp
        else if (zone.shape === 'canyon') wave = -((1 - Math.cos(u * Math.PI * 2)) * 0.5) * zone.amp
        const y = startH + wave + zone.net * ease
        points.push([Math.round(x), Math.round(z)])
        heights.push(Math.round(y * 10) / 10)
      }
    }
    h = startH + zone.net
  }
  return { points, heights }
}
