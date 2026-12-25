<script setup lang="ts">
import { computed, ref } from 'vue'
import { pdPayoff, type Move } from '../../games/engine'

// Your friend plays tit for tat, but 15% of messages arrive the wrong way round.
const ROUNDS = 12
const SLIP = 0.15
type Act = 'C' | 'D' | 'repair'
interface Turn { seenByYou: Move; seenByThem: Move; slipYou: boolean; slipThem: boolean; act: Act; pts: number }
const turns = ref<Turn[]>([])
const friendNext = ref<Move>('C')
const you = ref(0)
const friend = ref(0)
const done = computed(() => turns.value.length >= ROUNDS)
const flip = (m: Move): Move => (m === 'C' ? 'D' : 'C')

function play(act: Act) {
  const mine: Move = act === 'D' ? 'D' : 'C'
  const slipYou = act !== 'repair' && Math.random() < SLIP
  const slipThem = Math.random() < SLIP
  const seenByThem = slipYou ? flip(mine) : mine
  const seenByYou = slipThem ? flip(friendNext.value) : friendNext.value
  // Talking it through costs a point but always lands, and clears the air.
  const pts = pdPayoff(seenByThem, seenByYou) - (act === 'repair' ? 1 : 0)
  you.value += pts
  friend.value += pdPayoff(seenByYou, seenByThem)
  turns.value.push({ seenByYou, seenByThem, slipYou, slipThem, act, pts })
  friendNext.value = act === 'repair' ? 'C' : seenByThem
}
function reset() {
  turns.value = []
  friendNext.value = 'C'
  you.value = 0
  friend.value = 0
}
const word = (m: Move) => (m === 'C' ? 'warm 🙂' : 'cold 🧊')
</script>

<template>
  <LabFrame title="The misunderstanding game">
    <p>You and a good friend trade messages. Your friend is fair and simply mirrors how you last came across. But roughly 1 message in 7 lands wrong: a joke reads as a jab, a busy day looks like silence.</p>
    <div class="lab-stats"><span>Exchange <strong>{{ Math.min(turns.length + 1, ROUNDS) }}/{{ ROUNDS }}</strong></span><span>You <strong>{{ you }}</strong></span><span>Friend <strong>{{ friend }}</strong></span></div>
    <div v-if="turns.length && !done" class="lab-msg">Last time your friend came across as <strong>{{ word(turns[turns.length - 1].seenByYou) }}</strong>.</div>
    <div v-if="!done" class="lab-row">
      <button class="lab-btn" @click="play('C')">Be warm</button>
      <button class="lab-btn" @click="play('D')">Be cold back</button>
      <button class="lab-btn" @click="play('repair')">Call and talk it through (−1 effort)</button>
    </div>
    <div v-else class="lab-msg" :class="you + friend >= 56 ? 'good' : ''">
      Together you made <strong>{{ you + friend }}</strong> of a possible {{ ROUNDS * 6 }}. {{ turns.filter((t) => t.slipThem).length }} of your friend’s “cold” or “warm” moments were pure misunderstanding, marked ⚡ below.
      <div class="lab-row"><button class="lab-btn primary" @click="reset">Play again</button></div>
    </div>
    <ol class="lab-log">
      <li v-for="(t, i) in turns" :key="i">
        You {{ t.act === 'repair' ? 'talked it through' : 'came across ' + word(t.seenByThem) }}{{ done && t.slipYou ? ' ⚡' : '' }}; friend came across {{ word(t.seenByYou) }}{{ done && t.slipThem ? ' ⚡' : '' }} ({{ t.pts >= 0 ? '+' : '' }}{{ t.pts }})
      </li>
    </ol>
  </LabFrame>
</template>
