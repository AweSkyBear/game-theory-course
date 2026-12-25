<script setup lang="ts">
// <StrategyPlanner part="map|design|act" /> — one plan shared by the three capstone pages.
// Saved only in this browser; can be downloaded as a text file.
import { computed, onMounted, reactive, ref, watch } from 'vue'

const props = defineProps<{ part: 'map' | 'design' | 'act' }>()
const KEY = 'gtl-plan-v1'
const parts = {
  map: {
    title: 'Part 1: the map',
    fields: [
      ['situation', 'The situation, in two neutral sentences'],
      ['players', 'Who is involved? (Include people affected who have no say.)'],
      ['iwant', 'What do I really want, underneath my position?'],
      ['theywant', 'What do they probably want? What are they afraid of?'],
      ['moves', 'What can each of us do?'],
      ['shape', 'Which game does this look like? Once or repeated?'],
    ],
  },
  design: {
    title: 'Part 2: the design',
    fields: [
      ['stuck', 'What keeps us stuck in today’s outcome?'],
      ['change', 'Which change to the game would help? (repeat, talk, promise, trade, rule, exit)'],
      ['move', 'My next move, small and specific'],
      ['reply', 'If they respond well, I will… If they respond badly, I will…'],
      ['compass', 'The compass check: would I be fine if they knew exactly what I was doing, and why?'],
    ],
  },
  act: {
    title: 'Part 3: the commitment',
    fields: [
      ['when', 'When and where will I do it?'],
      ['who', 'Who will I tell, so that it actually happens?'],
      ['mine', 'What is in my control here, and what is not?'],
      ['review', 'Afterwards: what happened, what did I learn, what next?'],
    ],
  },
} as const

const plan = reactive<Record<string, string>>({})
const ready = ref(false)
onMounted(() => {
  try {
    Object.assign(plan, JSON.parse(localStorage.getItem(KEY) ?? '{}'))
  } catch {
    /* start empty */
  }
  ready.value = true
  watch(plan, (p) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(p))
    } catch {
      /* ignore */
    }
  })
})
const filled = computed(() => parts[props.part].fields.filter(([id]) => plan[id]?.trim()).length)

function download() {
  const text = Object.values(parts)
    .map((p) => `## ${p.title}\n\n${p.fields.map(([id, q]) => `**${q}**\n${plan[id]?.trim() || '(empty)'}`).join('\n\n')}`)
    .join('\n\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([`# My life strategy\n\n${text}\n`], { type: 'text/markdown' }))
  a.download = 'my-life-strategy.md'
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <LabFrame :title="parts[part].title" badge="🏁 YOUR PLAN">
    <label v-for="[id, q] in parts[part].fields" :key="id" class="f">
      <strong>{{ q }}</strong>
      <textarea v-model="plan[id]" :disabled="!ready" />
    </label>
    <div class="lab-row">
      <span>{{ filled }} of {{ parts[part].fields.length }} answered. Saved only in this browser.</span>
      <button class="lab-btn" @click="download">Download the whole plan</button>
    </div>
  </LabFrame>
</template>

<style scoped>
.f { display: block; margin-bottom: 14px; }
.f strong { display: block; margin-bottom: 4px; font-size: 14px; }
</style>
