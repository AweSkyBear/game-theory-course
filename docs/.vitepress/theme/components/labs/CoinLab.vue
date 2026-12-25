<script setup lang="ts">
import { computed, ref } from 'vue'
import { flipBet, growthRate } from '../../games/engine'

const FLIPS = 30
const START = 100
const share = ref(20)
const money = ref(START)
const flips = ref<boolean[]>([])
const done = computed(() => flips.value.length >= FLIPS || money.value < 1)
const growth = computed(() => growthRate(share.value / 100) * 100)

function flip(times = 1) {
  for (let i = 0; i < times && !done.value; i++) {
    const win = Math.random() < 0.6
    money.value = Math.round(flipBet(money.value, share.value / 100, win) * 100) / 100
    flips.value.push(win)
  }
}
function reset() {
  money.value = START
  flips.value = []
}
</script>

<template>
  <LabFrame title="The friendly coin">
    <p>This coin is on your side: it wins 60% of the time. You start with {{ START }} play points and get {{ FLIPS }} flips. Each time, choose what share of your points to stake. Win, and you gain the stake; lose, and it is gone.</p>
    <div class="lab-stats"><span>Points <strong>{{ money.toFixed(2) }}</strong></span><span>Flip <strong>{{ flips.length }}/{{ FLIPS }}</strong></span></div>
    <div class="coins" aria-hidden="true"><span v-for="(f, i) in flips" :key="i" :class="{ win: f }">{{ f ? '●' : '○' }}</span></div>
    <template v-if="!done">
      <label class="lab-row">Stake <input v-model.number="share" type="range" min="0" max="100" step="5" /> <strong>{{ share }}% of your points</strong></label>
      <div class="lab-row"><button class="lab-btn primary" @click="flip()">Flip once</button><button class="lab-btn" @click="flip(10)">Flip 10 times</button></div>
    </template>
    <div v-else class="lab-msg" :class="money > START ? 'good' : 'bad'">
      {{ money < 1 ? 'Wiped out, with the odds in your favour the whole time.' : money > START ? `You finished ahead with ${money.toFixed(2)}.` : `You finished behind with ${money.toFixed(2)}, despite a winning coin.` }}
      At a steady {{ share }}% stake, points typically change by <strong>{{ growth > 0 ? '+' : '' }}{{ growth.toFixed(1) }}%</strong> per flip in the long run.
      <div class="lab-row"><button class="lab-btn primary" @click="reset">Play again</button></div>
    </div>
  </LabFrame>
</template>

<style scoped>
.coins { min-height: 24px; font-size: 18px; letter-spacing: 3px; color: var(--vp-c-text-3); overflow-wrap: anywhere; }
.coins .win { color: var(--vp-c-brand-1); }
</style>
