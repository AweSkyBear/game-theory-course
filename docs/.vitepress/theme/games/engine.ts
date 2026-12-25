// Pure game logic used by the labs. No Vue, no DOM: tested by `npm test`.
// Randomness is always injected so results can be reproduced in tests.

export type Rng = () => number

/** Small seedable generator (mulberry32). */
export function seeded(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// ---------- one-shot matrix games ----------

/** cells[row][col] = [your payoff, their payoff] */
export type Cells = [number, number][][]

export const yourBest = (cells: Cells, r: number, c: number) =>
  cells.every((row) => row[c][0] <= cells[r][c][0])
export const theirBest = (cells: Cells, r: number, c: number) =>
  cells[r].every((cell) => cell[1] <= cells[r][c][1])

/** Pure-strategy Nash equilibria: cells where both sides are giving a best reply. */
export function stableCells(cells: Cells): [number, number][] {
  const out: [number, number][] = []
  cells.forEach((row, r) =>
    row.forEach((_, c) => {
      if (yourBest(cells, r, c) && theirBest(cells, r, c)) out.push([r, c])
    }),
  )
  return out
}

/** Row that is strictly better than every other row whatever the other side does. */
export function dominantRow(cells: Cells): number | undefined {
  const r = cells.findIndex((row, i) =>
    cells.every((other, j) => i === j || other.every((cell, c) => row[c][0] > cell[0])),
  )
  return r < 0 ? undefined : r
}
export function dominantCol(cells: Cells): number | undefined {
  return dominantRow(cells[0].map((_, c) => cells.map((row) => [row[c][1], row[c][0]] as [number, number])))
}

/** Is there another cell where nobody is worse off and somebody is better off? */
export function improvable(cells: Cells, r: number, c: number): boolean {
  const [a, b] = cells[r][c]
  return cells.flat().some(([x, y]) => x >= a && y >= b && (x > a || y > b))
}

// ---------- repeated prisoner's dilemma ----------

export type Move = 'C' | 'D'
export const PD = { reward: 3, temptation: 5, sucker: 0, punishment: 1 }

export function pdPayoff(me: Move, them: Move): number {
  if (me === 'C') return them === 'C' ? PD.reward : PD.sucker
  return them === 'C' ? PD.temptation : PD.punishment
}

export interface Strategy {
  id: string
  name: string
  blurb: string
  play: (mine: Move[], theirs: Move[], rng: Rng) => Move
}

const last = (m: Move[]) => m[m.length - 1]

export const strategies: Strategy[] = [
  { id: 'saint', name: 'Always kind', blurb: 'Cooperates no matter what.', play: () => 'C' },
  { id: 'taker', name: 'Always take', blurb: 'Defects no matter what.', play: () => 'D' },
  {
    id: 'tft',
    name: 'Tit for tat',
    blurb: 'Starts kind, then copies your last move.',
    play: (_m, t) => (t.length ? last(t) : 'C'),
  },
  {
    id: 'generous',
    name: 'Generous tit for tat',
    blurb: 'Like tit for tat, but forgives a third of the time.',
    play: (_m, t, rng) => (t.length && last(t) === 'D' && rng() > 1 / 3 ? 'D' : 'C'),
  },
  {
    id: 'grudge',
    name: 'Grudge holder',
    blurb: 'Kind until crossed once, then never again.',
    play: (_m, t) => (t.includes('D') ? 'D' : 'C'),
  },
  {
    id: 'moody',
    name: 'Coin flipper',
    blurb: 'Completely random.',
    play: (_m, _t, rng) => (rng() < 0.5 ? 'C' : 'D'),
  },
]

export function playMatch(a: Strategy, b: Strategy, rounds: number, noise: number, rng: Rng) {
  const ma: Move[] = []
  const mb: Move[] = []
  let sa = 0
  let sb = 0
  const slip = (m: Move): Move => (rng() < noise ? (m === 'C' ? 'D' : 'C') : m)
  for (let i = 0; i < rounds; i++) {
    const x = slip(a.play(ma, mb, rng))
    const y = slip(b.play(mb, ma, rng))
    ma.push(x)
    mb.push(y)
    sa += pdPayoff(x, y)
    sb += pdPayoff(y, x)
  }
  return { a: sa, b: sb, movesA: ma, movesB: mb }
}

/**
 * Everybody plays everybody else (also others of the same kind).
 * Returns each strategy's average points per round, best first.
 */
export function tournament(counts: Record<string, number>, rounds: number, noise: number, rng: Rng) {
  const crowd = strategies.flatMap((s) => Array.from({ length: counts[s.id] ?? 0 }, () => s))
  const total: Record<string, number> = {}
  const games: Record<string, number> = {}
  const add = (id: string, pts: number) => {
    total[id] = (total[id] ?? 0) + pts
    games[id] = (games[id] ?? 0) + 1
  }
  for (let i = 0; i < crowd.length; i++)
    for (let j = i + 1; j < crowd.length; j++) {
      const r = playMatch(crowd[i], crowd[j], rounds, noise, rng)
      add(crowd[i].id, r.a)
      add(crowd[j].id, r.b)
    }
  return Object.keys(total)
    .map((id) => ({ id, average: total[id] / games[id] / rounds }))
    .sort((x, y) => y.average - x.average)
}

// ---------- fairness ----------

/** Will a responder with this minimum share (0..1) accept the offer? */
export const accepts = (offer: number, pot: number, minShare: number) => offer / pot >= minShare

// ---------- team project (public goods) ----------

export const TEAM_MULTIPLIER = 2

export function teamRound(gifts: number[], budget = 10): number[] {
  const share = (gifts.reduce((s, g) => s + g, 0) * TEAM_MULTIPLIER) / gifts.length
  return gifts.map((g) => budget - g + share)
}

// ---------- fishery (commons) ----------

export const LAKE_MAX = 100

/** Fish left breed: the stock grows by half, up to what the lake can hold. */
export function lakeAfter(stock: number, caught: number): number {
  return Math.min(LAKE_MAX, Math.round(Math.max(0, stock - caught) * 1.5))
}

// ---------- favourable coin ----------

export function flipBet(money: number, share: number, win: boolean): number {
  const bet = money * share
  return win ? money + bet : money - bet
}

/** Long-run growth per flip of betting a fixed share on a coin that wins with chance p. */
export function growthRate(share: number, p = 0.6): number {
  if (share >= 1) return -1
  return Math.exp(p * Math.log(1 + share) + (1 - p) * Math.log(1 - share)) - 1
}
