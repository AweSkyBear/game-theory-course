<script setup lang="ts">
import { computed, ref } from 'vue'
import { lakeAfter, LAKE_MAX } from '../../games/engine'

const YEARS = 10
const names = ['Olga', 'Pavel', 'Kenji']
const agreement = ref(false)
const stock = ref(LAKE_MAX)
const year = ref(1)
const want = ref(8)
const yours = ref(0)
const village = ref(0)
const lastYou = ref(8)
const history = ref<number[]>([LAKE_MAX])
const log = ref<string[]>([])
const done = computed(() => year.value > YEARS || stock.value < 4)

function fish() {
  // Without a deal, the others copy the greediest behaviour they saw and add one. With one, they keep the quota.
  const quota = Math.floor(stock.value / 12)
  const others = names.map((_, i) => (agreement.value ? quota : Math.min(30, Math.max(8, lastYou.value) + year.value + i)))
  const mine = agreement.value ? Math.min(want.value, quota) : want.value
  const asked = mine + others.reduce((a, b) => a + b, 0)
  const scale = Math.min(1, stock.value / asked)
  const caught = Math.round(asked * scale)
  yours.value += Math.round(mine * scale)
  village.value += caught
  const before = stock.value
  stock.value = lakeAfter(stock.value, caught)
  history.value.push(stock.value)
  log.value.unshift(`Year ${year.value}: ${before} fish, ${caught} caught (you ${Math.round(mine * scale)}). Next spring: ${stock.value}.`)
  lastYou.value = want.value
  year.value++
}
function reset() {
  stock.value = LAKE_MAX
  year.value = 1
  yours.value = 0
  village.value = 0
  lastYou.value = 8
  history.value = [LAKE_MAX]
  log.value = []
}
</script>

<template>
  <LabFrame title="The village lake">
    <p>Four families share a lake that holds {{ LAKE_MAX }} fish. Each winter the fish left behind grow by half. Below 4 fish, the lake is dead.</p>
    <label class="lab-row"><input v-model="agreement" type="checkbox" :disabled="year > 1 && !done" /> The village met first and agreed a yearly quota (one twelfth of the stock each), with the catch counted openly on the pier</label>
    <div class="lab-stats"><span>Year <strong>{{ Math.min(year, YEARS) }}/{{ YEARS }}</strong></span><span>Fish in the lake <strong>{{ stock }}</strong></span><span>Your catch <strong>{{ yours }}</strong></span><span>Whole village <strong>{{ village }}</strong></span></div>
    <div class="chart" role="img" :aria-label="`Fish by year: ${history.join(', ')}`">
      <div v-for="(h, i) in history" :key="i" :style="{ height: Math.max(2, h) + '%' }" :title="`${h} fish`" />
    </div>
    <template v-if="!done">
      <label class="lab-row">Your catch <input v-model.number="want" type="range" min="0" :max="agreement ? Math.floor(stock / 12) : 30" /> <strong>{{ agreement ? Math.min(want, Math.floor(stock / 12)) : want }}</strong></label>
      <button class="lab-btn primary" @click="fish">Go fishing</button>
    </template>
    <div v-else class="lab-msg" :class="stock >= 80 ? 'good' : 'bad'">
      {{ stock < 4 ? 'The lake is dead. Nobody wanted this, and everybody helped.' : stock >= 80 ? 'The lake is as full as when you started, and it will feed your grandchildren.' : 'The lake survived, but barely.' }}
      Village total: {{ village }}.
      <div class="lab-row"><button class="lab-btn primary" @click="reset">Play again</button></div>
    </div>
    <ol class="lab-log" reversed><li v-for="l in log" :key="l">{{ l }}</li></ol>
  </LabFrame>
</template>

<style scoped>
.chart { display: flex; align-items: flex-end; gap: 6px; height: 90px; padding: 6px; border-radius: 8px; background: var(--vp-c-bg); }
.chart div { flex: 0 1 34px; border-radius: 4px 4px 0 0; background: var(--vp-c-brand-1); }
</style>
