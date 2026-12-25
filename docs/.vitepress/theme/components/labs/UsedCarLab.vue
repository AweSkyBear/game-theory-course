<script setup lang="ts">
import { computed, ref } from 'vue'

// Honest sellers can afford to offer a warranty; sellers of bad cars usually cannot.
interface Car { good: boolean; warranty: boolean; pitch: string }
const PRICE = 6
const GOOD = 9
const BAD = 2
const CHECK = 0.5
const CARS = 8
const pitches = ['“Drives like a dream!”', '“One careful owner.”', '“My aunt cried when I listed it.”', '“Never had a problem.”', '“Another buyer is coming at three.”', '“Honestly, best deal in town.”']

function makeCar(): Car {
  const good = Math.random() < 0.5
  return { good, warranty: Math.random() < (good ? 0.7 : 0.1), pitch: pitches[Math.floor(Math.random() * pitches.length)] }
}
const car = ref<Car>({ good: true, warranty: true, pitch: pitches[0] })
const n = ref(0) // 0 = not started
const cash = ref(0)
const checked = ref(false)
const log = ref<string[]>([])
const done = computed(() => n.value > CARS)

function start() {
  n.value = 1
  cash.value = 0
  log.value = []
  deal()
}
function deal() {
  car.value = makeCar()
  checked.value = false
}
function inspect() {
  checked.value = true
  cash.value -= CHECK
}
function decide(buy: boolean) {
  const c = car.value
  const what = c.good ? 'a good car' : 'a lemon 🍋'
  if (buy) {
    const v = (c.good ? GOOD : BAD) - PRICE
    cash.value += v
    log.value.unshift(`Car ${n.value}${c.warranty ? ' (warranty)' : ''}: bought ${what}, ${v > 0 ? '+' : ''}${v}k`)
  } else log.value.unshift(`Car ${n.value}${c.warranty ? ' (warranty)' : ''}: walked away from ${what}`)
  n.value++
  if (!done.value) deal()
}
</script>

<template>
  <LabFrame title="The used-car lot">
    <p>Every car costs €{{ PRICE }}k. A good one is worth €{{ GOOD }}k to you, a lemon only €{{ BAD }}k. Half are lemons, and only the seller knows which. A mechanic’s check costs €{{ CHECK }}k.</p>
    <button v-if="n === 0" class="lab-btn primary" @click="start">Visit the lot</button>
    <template v-else>
      <div class="lab-stats"><span>Car <strong>{{ Math.min(n, CARS) }}/{{ CARS }}</strong></span><span>Gain or loss <strong>{{ cash < 0 ? '−' : '' }}€{{ Math.abs(cash).toFixed(1) }}k</strong></span></div>
      <template v-if="!done">
        <div class="lab-msg">
          <div>Seller: {{ car.pitch }}</div>
          <div>{{ car.warranty ? '📄 Offers a one-year written warranty.' : 'No warranty. “Sold as seen.”' }}</div>
          <div v-if="checked"><strong>Mechanic: {{ car.good ? 'solid car.' : 'that is a lemon.' }}</strong></div>
        </div>
        <div class="lab-row">
          <button class="lab-btn" @click="decide(true)">Buy</button>
          <button class="lab-btn" @click="decide(false)">Walk away</button>
          <button class="lab-btn" :disabled="checked" @click="inspect">Pay for a check</button>
        </div>
      </template>
      <div v-else class="lab-msg" :class="cash > 4 ? 'good' : ''">
        {{ cash > 4 ? 'Well bought.' : cash >= 0 ? 'You came out even or slightly ahead.' : 'The lemons got you.' }} Which told you more: the pitch or the warranty?
        <div class="lab-row"><button class="lab-btn primary" @click="start">Play again</button></div>
      </div>
      <ol class="lab-log" reversed><li v-for="l in log" :key="l">{{ l }}</li></ol>
    </template>
  </LabFrame>
</template>
