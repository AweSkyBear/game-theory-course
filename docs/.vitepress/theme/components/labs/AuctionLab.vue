<script setup lang="ts">
import { computed, ref } from 'vue'

// Common-value auction. Everybody's guess is honest but noisy: true value ± 40%.
const ROUNDS = 8
const RIVALS = 5
const noisy = (v: number) => Math.round(v * (0.6 + Math.random() * 0.8))
const truth = ref(0)
const guess = ref(0)
const bid = ref(0)
const n = ref(0)
const profit = ref(0)
const wins = ref(0)
const log = ref<string[]>([])
const done = computed(() => n.value > ROUNDS)

function deal() {
  truth.value = 200 + Math.round(Math.random() * 600)
  guess.value = noisy(truth.value)
  bid.value = guess.value
}
function start() {
  n.value = 1
  profit.value = 0
  wins.value = 0
  log.value = []
  deal()
}
function send(pass = false) {
  // rivals shade their guesses a little
  const best = Math.max(...Array.from({ length: RIVALS }, () => Math.round(noisy(truth.value) * 0.7)))
  if (!pass && bid.value > best) {
    const p = truth.value - bid.value
    profit.value += p
    wins.value++
    log.value.unshift(`Unit ${n.value}: won at €${bid.value}, worth €${truth.value} → ${p >= 0 ? '+' : '−'}€${Math.abs(p)}`)
  } else log.value.unshift(`Unit ${n.value}: ${pass ? 'passed' : `outbid at €${best}`}, it was worth €${truth.value}`)
  n.value++
  if (!done.value) deal()
}
</script>

<template>
  <LabFrame title="The storage-unit auction">
    <p>Behind the door is a pile of stuff worth the <strong>same to everyone</strong>. You and {{ RIVALS }} rivals each peek in and make an honest but rough guess (up to 40% off either way). Highest sealed bid wins and pays what it bid.</p>
    <button v-if="n === 0" class="lab-btn primary" @click="start">Start bidding</button>
    <template v-else>
      <div class="lab-stats"><span>Unit <strong>{{ Math.min(n, ROUNDS) }}/{{ ROUNDS }}</strong></span><span>Won <strong>{{ wins }}</strong></span><span>Profit <strong>{{ profit < 0 ? '−' : '' }}€{{ Math.abs(profit) }}</strong></span></div>
      <template v-if="!done">
        <div class="lab-msg">Your peek suggests about <strong>€{{ guess }}</strong>.</div>
        <label class="lab-row">Bid <input v-model.number="bid" type="range" min="0" :max="Math.round(guess * 1.3)" step="5" /> <strong>€{{ bid }}</strong> <span>({{ guess ? Math.round((bid / guess) * 100) : 0 }}% of your guess)</span></label>
        <div class="lab-row"><button class="lab-btn primary" @click="send()">Send bid</button><button class="lab-btn" @click="send(true)">Pass</button></div>
      </template>
      <div v-else class="lab-msg" :class="profit > 0 ? 'good' : profit < 0 ? 'bad' : ''">
        {{ profit < 0 ? 'You won auctions and lost money: the winner’s curse.' : profit > 0 ? 'You came out ahead. Restraint beats excitement.' : 'No gain, no pain.' }}
        <div class="lab-row"><button class="lab-btn primary" @click="start">Play again</button></div>
      </div>
      <ol class="lab-log" reversed><li v-for="l in log" :key="l">{{ l }}</li></ol>
    </template>
  </LabFrame>
</template>
