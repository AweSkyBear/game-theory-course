<script setup lang="ts">
import { computed, ref } from 'vue'
import { teamRound } from '../../games/engine'

const ROUNDS = 8
const names = ['You', 'Priya', 'Marco', 'Sam']
const visible = ref(false)
const give = ref(10)
// Priya and Marco mirror the group. Sam coasts, unless contributions are visible.
const mates = ref([8, 7, 2])
const last = ref<{ gifts: number[]; pay: number[] }>()
const totals = ref([0, 0, 0, 0])
const round = ref(1)
const groupHistory = ref<number[]>([])
const done = computed(() => round.value > ROUNDS)

function play() {
  const gifts = [give.value, ...mates.value]
  const pay = teamRound(gifts)
  last.value = { gifts, pay }
  totals.value = totals.value.map((t, i) => t + pay[i])
  const avg = gifts.reduce((a, b) => a + b, 0) / 4
  groupHistory.value.push(Math.round(avg * 10))
  const clamp = (x: number) => Math.max(0, Math.min(10, Math.round(x)))
  mates.value = [
    clamp(avg + (visible.value ? 1 : 0)),
    clamp(avg + (visible.value ? 1 : -1)),
    clamp(visible.value ? mates.value[2] + 2 : 1),
  ]
  round.value++
}
function reset() {
  mates.value = [8, 7, 2]
  last.value = undefined
  totals.value = [0, 0, 0, 0]
  round.value = 1
  groupHistory.value = []
}
</script>

<template>
  <LabFrame title="The group project">
    <p>Each round everyone has 10 hours. Hours put into the project are <strong>doubled</strong> and shared equally by all four. Hours kept are yours alone.</p>
    <label class="lab-row"><input v-model="visible" type="checkbox" :disabled="round > 1 && !done" /> Everyone can see who contributed what (choose before round 1)</label>
    <template v-if="!done">
      <label class="lab-row">Round {{ round }}/{{ ROUNDS }}. You give <input v-model.number="give" type="range" min="0" max="10" /> <strong>{{ give }} hours</strong></label>
      <button class="lab-btn primary" @click="play">Work</button>
    </template>
    <div v-if="last" class="scroll">
      <table>
        <thead><tr><th></th><th v-for="n in names" :key="n">{{ n }}</th></tr></thead>
        <tbody>
          <tr><th>Gave last round</th><td v-for="(g, i) in last.gifts" :key="i">{{ visible || i === 0 ? g : '?' }}</td></tr>
          <tr><th>Total earned</th><td v-for="(t, i) in totals" :key="i">{{ visible || i === 0 || done ? t : '?' }}</td></tr>
        </tbody>
      </table>
    </div>
    <div v-if="groupHistory.length" class="lab-stats"><span>Team effort by round: <strong>{{ groupHistory.map((g) => g + '%').join(' → ') }}</strong></span></div>
    <div v-if="done" class="lab-msg">
      The team earned <strong>{{ totals.reduce((a, b) => a + b, 0) }}</strong> of a possible {{ ROUNDS * 80 }}. Now play again with the visibility box {{ visible ? 'off' : 'on' }} and the same choices.
      <div class="lab-row"><button class="lab-btn primary" @click="reset">Play again</button></div>
    </div>
  </LabFrame>
</template>

<style scoped>
.scroll { overflow-x: auto; }
th, td { padding: 6px 12px; text-align: left; font-size: 14px; font-variant-numeric: tabular-nums; }
</style>
