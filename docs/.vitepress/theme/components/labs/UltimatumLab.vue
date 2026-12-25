<script setup lang="ts">
import { computed, ref } from 'vue'
import { accepts } from '../../games/engine'

const POT = 100
const ROUNDS = 8
// Hidden minimum shares: a mix loosely shaped like lab results (few accept crumbs, almost all accept 40%+).
const pool = [0.05, 0.15, 0.2, 0.25, 0.3, 0.3, 0.35, 0.4]
const shuffled = () => [...pool].sort(() => Math.random() - 0.5)
const names = ['Mia', 'Tom', 'Yuki', 'Omar', 'Lena', 'Raj', 'Sofia', 'Jun']
const people = ref(pool)
const offer = ref(30)
const history = ref<{ name: string; offer: number; ok: boolean }[]>([])
const round = computed(() => history.value.length)
const done = computed(() => round.value >= ROUNDS)
const yours = computed(() => history.value.reduce((s, h) => s + (h.ok ? POT - h.offer : 0), 0))
const theirs = computed(() => history.value.reduce((s, h) => s + (h.ok ? h.offer : 0), 0))
const lost = computed(() => history.value.filter((h) => !h.ok).length * POT)

function send() {
  if (round.value === 0) people.value = shuffled()
  history.value.push({ name: names[round.value], offer: offer.value, ok: accepts(offer.value, POT, people.value[round.value]) })
}
</script>

<template>
  <LabFrame title="Make them an offer">
    <p>You and a stranger can share €{{ POT }}. You propose the split. If they say no, <strong>you both get nothing</strong>. You meet {{ ROUNDS }} different people, each with their own private sense of what is insulting.</p>
    <template v-if="!done">
      <label class="lab-row">
        Offer {{ names[round] }}:
        <input v-model.number="offer" type="range" min="0" max="100" step="5" />
        <strong>€{{ offer }}</strong> <span>(you keep €{{ POT - offer }})</span>
      </label>
      <button class="lab-btn primary" @click="send">Make the offer</button>
    </template>
    <div v-if="history.length" class="lab-stats">
      <span>You <strong>€{{ yours }}</strong></span><span>Them <strong>€{{ theirs }}</strong></span><span>Burned in refusals <strong>€{{ lost }}</strong></span>
    </div>
    <ul class="lab-log">
      <li v-for="h in [...history].reverse()" :key="h.name">{{ h.name }}: offered €{{ h.offer }} → {{ h.ok ? '✔ accepted' : '✘ refused, both get €0' }}</li>
    </ul>
    <div v-if="done" class="lab-msg" :class="lost === 0 ? 'good' : ''">
      {{ lost === 0 ? 'Every deal closed. Look at your total: generosity was cheap insurance.' : 'Each refusal cost both sides everything. Try a run where you never offer below €40 and compare.' }}
      <div class="lab-row"><button class="lab-btn primary" @click="history = []">Play again</button></div>
    </div>
  </LabFrame>
</template>
