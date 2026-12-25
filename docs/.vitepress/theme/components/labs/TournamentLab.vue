<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { seeded, strategies, tournament } from '../../games/engine'

const counts = reactive<Record<string, number>>({ saint: 3, taker: 2, tft: 3, generous: 2, grudge: 2, moody: 1 })
const noise = ref(0)
const results = ref<{ id: string; average: number }[]>([])
const total = computed(() => Object.values(counts).reduce((a, b) => a + b, 0))
const crowdAverage = ref(0)
const info = (id: string) => strategies.find((s) => s.id === id)!

function bump(id: string, by: number) {
  counts[id] = Math.min(8, Math.max(0, counts[id] + by))
}
function run() {
  // average several tournaments so that one lucky run does not mislead
  const sum: Record<string, number> = {}
  const runs = 20
  for (let i = 0; i < runs; i++)
    for (const r of tournament({ ...counts }, 50, noise.value / 100, seeded(Math.floor(Math.random() * 1e9))))
      sum[r.id] = (sum[r.id] ?? 0) + r.average / runs
  results.value = Object.entries(sum).map(([id, average]) => ({ id, average })).sort((a, b) => b.average - a.average)
  crowdAverage.value = results.value.reduce((s, r) => s + r.average * counts[r.id], 0) / total.value
}
</script>

<template>
  <LabFrame title="The trust tournament">
    <p>Fill a town with characters. Everyone meets everyone for 50 rounds. Both kind: 3 points each. Both take: 1 each. One takes from the other: 5 and 0.</p>
    <div class="people">
      <div v-for="s in strategies" :key="s.id" class="person">
        <div><strong>{{ s.name }}</strong><br /><small>{{ s.blurb }}</small></div>
        <div class="count">
          <button class="lab-btn" :aria-label="`Fewer: ${s.name}`" @click="bump(s.id, -1)">−</button>
          <span>{{ counts[s.id] }}</span>
          <button class="lab-btn" :aria-label="`More: ${s.name}`" @click="bump(s.id, 1)">+</button>
        </div>
      </div>
    </div>
    <label class="lab-row">
      Misunderstandings: {{ noise }}%
      <input v-model.number="noise" type="range" min="0" max="20" />
    </label>
    <button class="lab-btn primary" :disabled="total < 2" @click="run">Run the tournament</button>
    <div v-if="results.length" aria-live="polite">
      <div v-for="r in results" :key="r.id" class="bar">
        <span>{{ info(r.id).name }}</span>
        <div class="lab-meter"><div :style="{ width: (r.average / 5) * 100 + '%' }" /></div>
        <strong>{{ r.average.toFixed(2) }}</strong>
      </div>
      <div class="lab-msg">Average happiness of the whole town: <strong>{{ crowdAverage.toFixed(2) }}</strong> points per round (3.00 is full cooperation, 1.00 is everyone taking).</div>
    </div>
  </LabFrame>
</template>

<style scoped>
.people { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 8px; }
.person { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 8px 12px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg); font-size: 14px; }
small { color: var(--vp-c-text-2); }
.count { display: flex; align-items: center; gap: 8px; font-weight: 600; }
.count .lab-btn { padding: 2px 10px; }
.bar { display: grid; grid-template-columns: 150px 1fr 44px; align-items: center; gap: 10px; margin: 8px 0; font-size: 14px; font-variant-numeric: tabular-nums; }
@media (max-width: 480px) { .bar { grid-template-columns: 104px 1fr 40px; } }
</style>
