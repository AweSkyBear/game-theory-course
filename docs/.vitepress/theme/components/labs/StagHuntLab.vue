<script setup lang="ts">
import { computed, ref } from 'vue'

// Each neighbour comes when their hope (0..100) passes their personal bar.
interface Neighbour { name: string; bar: number; hope: number }
const fresh = (): Neighbour[] => [
  { name: 'Ana', bar: 35, hope: 30 },
  { name: 'Ben', bar: 45, hope: 30 },
  { name: 'Chen', bar: 55, hope: 30 },
  { name: 'Dilan', bar: 65, hope: 30 },
  { name: 'Eva', bar: 75, hope: 30 },
]
const people = ref(fresh())
const week = ref(1)
const energy = ref(6)
const score = ref(0)
const log = ref<string[]>([])
const WEEKS = 8
const NEEDED = 4
const done = computed(() => week.value > WEEKS)

const moves = [
  { id: 'home', label: 'Stay home', cost: 0, lift: 0 },
  { id: 'come', label: 'Turn up yourself', cost: 1, lift: 8 },
  { id: 'invite', label: 'Turn up + invite each person', cost: 2, lift: 18 },
]
function play(m: (typeof moves)[number]) {
  people.value.forEach((p) => (p.hope = Math.min(100, p.hope + m.lift)))
  const came = people.value.filter((p) => p.hope >= p.bar)
  const youCame = m.id !== 'home'
  const crowd = came.length + (youCame ? 1 : 0)
  const works = crowd >= NEEDED
  energy.value -= m.cost
  // Seeing a full garden raises hope; seeing an empty one lowers it.
  people.value.forEach((p) => (p.hope = Math.max(0, Math.min(100, p.hope + (works ? 15 : crowd >= 2 ? 4 : -8)))))
  const gain = works ? (youCame ? 4 : 0) : 0
  score.value += gain
  if (works) energy.value += 1
  log.value.unshift(
    `Week ${week.value}: ${m.label.toLowerCase()}. ${came.length ? came.map((p) => p.name).join(', ') + ' came' : 'Nobody else came'}${works ? '. The garden day works! 🌻' : `, ${crowd} of ${NEEDED} needed.`}`,
  )
  week.value++
}
function reset() {
  people.value = fresh()
  week.value = 1
  energy.value = 6
  score.value = 0
  log.value = []
}
</script>

<template>
  <LabFrame title="Start something together">
    <p>You want a neighbourhood garden day. It only works if at least {{ NEEDED }} people (you included) turn up. Everyone likes the idea, but nobody wants to be the only one there. You have {{ WEEKS }} weeks.</p>
    <div class="lab-stats">
      <span>Week <strong>{{ Math.min(week, WEEKS) }}/{{ WEEKS }}</strong></span>
      <span>Your energy <strong>{{ energy }}</strong></span>
      <span>Good memories <strong>{{ score }}</strong></span>
    </div>
    <div v-for="p in people" :key="p.name" class="n">
      <span>{{ p.name }}</span>
      <div class="lab-meter" :title="`${p.name}'s hope`"><div :style="{ width: p.hope + '%' }" /></div>
      <small>{{ p.hope >= p.bar ? 'would come' : 'unsure' }}</small>
    </div>
    <div v-if="!done" class="lab-row">
      <button v-for="m in moves" :key="m.id" class="lab-btn" :disabled="energy < m.cost" @click="play(m)">{{ m.label }} (energy −{{ m.cost }})</button>
    </div>
    <div v-else class="lab-msg" :class="score >= 16 ? 'good' : ''">
      {{ score >= 16 ? 'You started a tradition. Early effort did the heavy lifting; after that the group carried itself.' : score > 0 ? 'It worked for a while. What would happen if you put your energy in earlier?' : 'It never took off. Hope fades when nobody goes first.' }}
      <div class="lab-row"><button class="lab-btn primary" @click="reset">Play again</button></div>
    </div>
    <ol class="lab-log" reversed><li v-for="l in log" :key="l">{{ l }}</li></ol>
  </LabFrame>
</template>

<style scoped>
.n { display: grid; grid-template-columns: 60px 1fr 86px; gap: 10px; align-items: center; margin: 6px 0; font-size: 14px; }
small { color: var(--vp-c-text-2); }
</style>
