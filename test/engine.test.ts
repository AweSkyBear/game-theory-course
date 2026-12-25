import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as g from '../docs/.vitepress/theme/games/engine.ts'

const by = (id: string) => g.strategies.find((s) => s.id === id)!
const pd: g.Cells = [[[3, 3], [0, 5]], [[5, 0], [1, 1]]]

test('prisoner’s dilemma: taking dominates, and the stable cell is improvable', () => {
  assert.deepEqual(g.stableCells(pd), [[1, 1]])
  assert.equal(g.dominantRow(pd), 1)
  assert.equal(g.dominantCol(pd), 1)
  assert.equal(g.improvable(pd, 1, 1), true)
  assert.equal(g.improvable(pd, 0, 0), false)
})

test('stag hunt has two stable cells and no dominant move', () => {
  const stag: g.Cells = [[[4, 4], [0, 2]], [[2, 0], [2, 2]]]
  assert.deepEqual(g.stableCells(stag), [[0, 0], [1, 1]])
  assert.equal(g.dominantRow(stag), undefined)
})

test('dominantCol reads the other player’s payoffs', () => {
  const m: g.Cells = [[[0, 1], [0, 2]], [[0, 3], [0, 4]]]
  assert.equal(g.dominantCol(m), 1)
  assert.equal(g.dominantRow(m), undefined)
})

test('tit for tat copies, grudge never forgives', () => {
  const r = () => 0.5
  assert.equal(by('tft').play([], [], r), 'C')
  assert.equal(by('tft').play(['C'], ['D'], r), 'D')
  assert.equal(by('tft').play(['C', 'D'], ['D', 'C'], r), 'C')
  assert.equal(by('grudge').play(['C', 'D'], ['D', 'C'], r), 'D')
})

test('matches score correctly without noise', () => {
  const rng = g.seeded(1)
  const kind = g.playMatch(by('tft'), by('tft'), 10, 0, rng)
  assert.deepEqual([kind.a, kind.b], [30, 30])
  const taken = g.playMatch(by('tft'), by('taker'), 10, 0, rng)
  assert.deepEqual([taken.a, taken.b], [9, 14])
})

// These back up specific claims made in the module 02 lab.
const mean = (counts: Record<string, number>, noise: number) => {
  const sum: Record<string, number> = {}
  for (let s = 0; s < 40; s++)
    for (const r of g.tournament(counts, 50, noise, g.seeded(s))) sum[r.id] = (sum[r.id] ?? 0) + r.average / 40
  return sum
}
test('lab claim: takers beat a crowd of saints', () => {
  const m = mean({ saint: 6, taker: 2 }, 0)
  assert.ok(m.taker > m.saint)
})
test('lab claim: takers lose to a crowd of reciprocators', () => {
  const m = mean({ tft: 6, taker: 2 }, 0)
  assert.ok(m.tft > m.taker)
})
test('lab claim: with noise, forgiveness beats strict tit for tat among their own kind', () => {
  assert.ok(mean({ generous: 6 }, 0.05).generous > mean({ tft: 6 }, 0.05).tft + 0.2)
  assert.ok(mean({ tft: 6 }, 0.05).tft > mean({ grudge: 6 }, 0.05).grudge)
})

test('team project: giving helps the group but costs the giver', () => {
  assert.deepEqual(g.teamRound([10, 10, 10, 10]), [20, 20, 20, 20])
  assert.deepEqual(g.teamRound([0, 10, 10, 10]), [25, 15, 15, 15])
  assert.deepEqual(g.teamRound([0, 0, 0, 0]), [10, 10, 10, 10])
})

test('lake: a third of a full lake is sustainable, more is not', () => {
  assert.equal(g.lakeAfter(100, 33), 100)
  assert.ok(g.lakeAfter(100, 50) < 100)
  assert.equal(g.lakeAfter(20, 40), 0)
})

test('coin: 20% is the best fixed bet, and big bets shrink money', () => {
  const best = [0.05, 0.1, 0.2, 0.3, 0.4, 0.5].sort((a, b) => g.growthRate(b) - g.growthRate(a))[0]
  assert.equal(best, 0.2)
  assert.ok(g.growthRate(0.5) < 0)
  assert.equal(g.growthRate(1), -1)
  assert.equal(g.flipBet(100, 0.2, true), 120)
  assert.equal(g.flipBet(100, 0.2, false), 80)
})

test('fairness threshold', () => {
  assert.equal(g.accepts(30, 100, 0.3), true)
  assert.equal(g.accepts(20, 100, 0.3), false)
})
