<script setup lang="ts">
/**
 * <PayoffMatrix title you them :rows="['A','B']" :cols="['A','B']"
 *   :cells="[[[3,3],[0,5]],[[5,0],[1,1]]]" :notes="[['..','..'],['..','..']]" />
 * cells[row][col] = [your payoff, their payoff]. Best replies are worked out, never typed in.
 */
import { computed, ref } from 'vue'
import { improvable, stableCells, theirBest, yourBest, type Cells } from '../games/engine'

const props = withDefaults(
  defineProps<{
    title: string
    you?: string
    them?: string
    rows: string[]
    cols: string[]
    cells: Cells
    notes?: string[][]
  }>(),
  { you: 'You', them: 'Them' },
)

const reveal = ref(false)
const picked = ref<[number, number]>()
const stable = computed(() => stableCells(props.cells))
const isStable = (r: number, c: number) => stable.value.some(([a, b]) => a === r && b === c)
const isPicked = (r: number, c: number) => picked.value?.[0] === r && picked.value?.[1] === c

const verdict = computed(() => {
  if (!stable.value.length) return 'No square is stable: whatever happens, someone wants to switch. Expect mixing and surprise.'
  const names = stable.value.map(([r, c]) => `“${props.rows[r]} / ${props.cols[c]}”`).join(' and ')
  const stuck = stable.value.length === 1 && improvable(props.cells, ...stable.value[0])
  return stuck
    ? `The stable outcome is ${names}, yet another square is better for both. That gap is the whole problem.`
    : `Stable outcome${stable.value.length > 1 ? 's' : ''}: ${names}. Nobody gains by switching alone.`
})
</script>

<template>
  <LabFrame :title="title" badge="PAYOFF TABLE">
    <div class="scroll">
      <table class="pm">
        <thead>
          <tr>
            <th scope="col"><span class="y">{{ you }}</span> ↓ &nbsp; <span class="t">{{ them }}</span> →</th>
            <th v-for="c in cols" :key="c" scope="col" class="t">{{ c }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, r) in cells" :key="r">
            <th scope="row" class="y">{{ rows[r] }}</th>
            <td v-for="(cell, c) in row" :key="c">
              <button
                class="cell"
                :class="{ stable: reveal && isStable(r, c), picked: isPicked(r, c) }"
                :aria-label="`${rows[r]} / ${cols[c]}: ${you} ${cell[0]}, ${them} ${cell[1]}`"
                @click="picked = [r, c]"
              >
                <span class="y" :class="{ best: reveal && yourBest(cells, r, c) }">{{ cell[0] }}</span>
                <span class="sep">,</span>
                <span class="t" :class="{ best: reveal && theirBest(cells, r, c) }">{{ cell[1] }}</span>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="picked" class="lab-msg">
      <strong>{{ rows[picked[0]] }} / {{ cols[picked[1]] }}:</strong>
      {{ notes?.[picked[0]]?.[picked[1]] ?? '' }}
      {{ you }}: {{ cells[picked[0]][picked[1]][0] }}. {{ them }}: {{ cells[picked[0]][picked[1]][1] }}.
    </div>
    <div class="lab-row">
      <button class="lab-btn" :class="{ on: reveal }" @click="reveal = !reveal">
        {{ reveal ? 'Hide' : 'Show' }} best replies
      </button>
      <span class="hint">First number: {{ you }}. Second: {{ them }}. Tap a square to see the story.</span>
    </div>
    <div v-if="reveal" class="lab-msg">{{ verdict }}</div>
  </LabFrame>
</template>

<style scoped>
.scroll {
  overflow-x: auto;
}
.pm {
  border-collapse: separate;
  border-spacing: 6px;
  font-size: 14px;
}
.pm th {
  padding: 4px 8px;
  text-align: left;
  font-weight: 600;
  max-width: 170px;
}
.pm thead th:not(:first-child) {
  text-align: center;
}
.y {
  color: var(--vp-c-brand-1);
}
.t {
  color: var(--course-accent);
}
.cell {
  width: 118px;
  padding: 14px 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  font-size: 18px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.cell:hover,
.cell.picked {
  border-color: var(--vp-c-brand-1);
}
.cell.stable {
  background: var(--vp-c-brand-soft);
  box-shadow: inset 0 0 0 2px var(--vp-c-brand-1);
}
.sep {
  color: var(--vp-c-text-3);
  margin-right: 6px;
}
.best {
  text-decoration: underline;
  text-decoration-thickness: 3px;
  text-underline-offset: 4px;
}
.hint {
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
