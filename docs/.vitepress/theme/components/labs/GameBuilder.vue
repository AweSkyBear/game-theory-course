<script setup lang="ts">
import { computed, ref } from 'vue'
import { dominantCol, dominantRow, improvable, stableCells, type Cells } from '../../games/engine'

interface Preset { name: string; rows: string[]; cols: string[]; cells: Cells }
const presets: Preset[] = [
  { name: 'Dirty kitchen', rows: ['Clean', 'Leave it'], cols: ['Clean', 'Leave it'], cells: [[[3, 3], [0, 5]], [[5, 0], [1, 1]]] },
  { name: 'Start a band', rows: ['Commit', 'Stay home'], cols: ['Commit', 'Stay home'], cells: [[[4, 4], [0, 2]], [[2, 0], [2, 2]]] },
  { name: 'Narrow road', rows: ['Give way', 'Push on'], cols: ['Give way', 'Push on'], cells: [[[2, 2], [1, 3]], [[3, 1], [0, 0]]] },
  { name: 'Film night', rows: ['Comedy', 'Drama'], cols: ['Comedy', 'Drama'], cells: [[[3, 2], [0, 0]], [[0, 0], [2, 3]]] },
  { name: 'Goalkeeper', rows: ['Dive left', 'Dive right'], cols: ['Kick left', 'Kick right'], cells: [[[1, 0], [0, 1]], [[0, 1], [1, 0]]] },
]
const game = ref<Preset>(structuredClone(presets[0]))
const load = (p: Preset) => (game.value = structuredClone(p))

const reading = computed(() => {
  const { cells, rows, cols } = game.value
  const out: string[] = []
  const dr = dominantRow(cells)
  const dc = dominantCol(cells)
  out.push(dr === undefined ? 'You have no move that is always best: it depends on them.' : `“${rows[dr]}” is always better for you, whatever they do.`)
  out.push(dc === undefined ? 'They have no move that is always best: it depends on you.' : `“${cols[dc]}” is always better for them, whatever you do.`)
  const st = stableCells(cells)
  if (!st.length) out.push('Nothing is stable. Being predictable is the only real mistake here.')
  else out.push(`Stable: ${st.map(([r, c]) => `${rows[r]} / ${cols[c]}`).join('; ')}.`)
  const bad = st.filter(([r, c]) => improvable(cells, r, c))
  if (st.length === 1 && bad.length) out.push('Trap! You can both do better than the stable outcome, but not by acting alone. Change the game: repeat it, talk, or make promises that stick.')
  else if (st.length > 1 && bad.length) out.push('One stable outcome beats another. You need trust and a clear first step.')
  else if (st.length > 1) out.push('Several stable outcomes, and you prefer different ones. Talk, take turns, or agree on a rule.')
  return out
})
</script>

<template>
  <LabFrame title="Game builder">
    <p>Load a situation, or type your own names and scores (higher is better). The reading updates as you type.</p>
    <div class="lab-row">
      <button v-for="p in presets" :key="p.name" class="lab-btn" :class="{ on: p.name === game.name }" @click="load(p)">{{ p.name }}</button>
    </div>
    <div class="scroll">
      <table>
        <thead>
          <tr>
            <th>You ↓ &nbsp; Them →</th>
            <th v-for="(_, c) in game.cols" :key="c"><input v-model="game.cols[c]" type="text" :aria-label="`Their move ${c + 1}`" /></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, r) in game.cells" :key="r">
            <th><input v-model="game.rows[r]" type="text" :aria-label="`Your move ${r + 1}`" /></th>
            <td v-for="(cell, c) in row" :key="c">
              <input v-model.number="cell[0]" type="number" class="y" :aria-label="`Your score for ${game.rows[r]} / ${game.cols[c]}`" />
              <input v-model.number="cell[1]" type="number" class="t" :aria-label="`Their score for ${game.rows[r]} / ${game.cols[c]}`" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="lab-msg" aria-live="polite">
      <div v-for="line in reading" :key="line">{{ line }}</div>
    </div>
  </LabFrame>
</template>

<style scoped>
.scroll { overflow-x: auto; }
th, td { padding: 4px 6px; text-align: left; font-size: 14px; }
td { white-space: nowrap; }
input[type='text'] { width: 124px; }
input[type='number'] { width: 58px; margin-right: 4px; font-weight: 600; }
.y { color: var(--vp-c-brand-1) !important; }
.t { color: var(--course-accent) !important; }
</style>
