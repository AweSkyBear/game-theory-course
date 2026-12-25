<script setup lang="ts">
import { ref } from 'vue'

interface Dilemma { title: string; story: string; options: { label: string; result: string }[]; strategy: string; west: string; east: string }
const dilemmas: Dilemma[] = [
  {
    title: 'The extra change',
    story: 'A tired cashier at your local shop gives you €20 too much. You notice outside.',
    options: [
      { label: 'Go back and return it', result: 'It costs you two minutes. The cashier does not have to cover the gap, and you walk home light.' },
      { label: 'Keep it, they will never know', result: 'You are €20 richer. The cashier may be the one who pays, and you now know something about yourself.' },
    ],
    strategy: 'You will shop here for years. A name for honesty is worth far more than €20. And if nobody could ever find out? Then strategy goes quiet, and character has to speak.',
    west: 'Kant’s test: could you want everyone to do this? A world where nobody corrects mistakes in their own favour is a world with no trust at the till.',
    east: 'Confucian thought praises being watchful over yourself when alone. The unseen moment is where character is made.',
  },
  {
    title: 'The stolen idea',
    story: 'In a meeting, a colleague presents your idea as their own. The boss loves it.',
    options: [
      { label: 'Expose them in the meeting', result: 'You may win the point and lose the room. The colleague now has a reason to fight you.' },
      { label: 'Say nothing, ever', result: 'Peace today. But the silence teaches them it works.' },
      { label: 'Build on it aloud, then talk privately', result: '“Glad you like it. When I drafted this last week, the next step was…” Credit is restored without a public wound, and the private talk sets a limit.' },
    ],
    strategy: 'It is a repeated game. No response invites a repeat; too much response starts a feud. Answer clearly, once, in proportion.',
    west: 'Aristotle’s middle way between cowardice and rage: angry with the right person, to the right degree, at the right time.',
    east: 'Let the other person keep face and you leave them a road back. Correct privately, and the relationship can survive the correction.',
  },
  {
    title: 'The friend’s business',
    story: 'A close friend asks what you think of their business plan. You see a serious flaw. They have already told everyone about it.',
    options: [
      { label: '“Looks great!”', result: 'A pleasant evening, and an expensive year for your friend.' },
      { label: 'Tell them, kindly and specifically', result: 'An uncomfortable half hour. They may be hurt, and they still have time to fix it.' },
    ],
    strategy: 'Praise that you give to everything carries no information. Being willing to pay the price of an awkward talk is what makes your praise believable later.',
    west: 'Aristotle’s highest friendship wishes the other person’s good for their own sake, not their approval.',
    east: 'The Analects advise loyal counsel to friends, offered skilfully, and stopping if it is not welcome. Honest, but not hammering.',
  },
  {
    title: 'The family dinner',
    story: 'Your parents expect you every Sunday. You have a chance to train on Sundays for something you care about.',
    options: [
      { label: 'Just stop coming', result: 'You are free, and they are left to guess what it means.' },
      { label: 'Give up the training', result: 'Peace, with a slow drip of resentment.' },
      { label: 'Explain, and offer Wednesdays', result: 'They hear that the bond matters and the day does not. You both keep the thing you value.' },
    ],
    strategy: 'They want connection; you want Sundays. Different interests mean there is a trade that makes both sides better off.',
    west: 'Your life is yours to shape. Autonomy is a real value, and it does not require coldness.',
    east: 'Respect for parents is more than turning up: it is the care in how you do it. A gentle explanation honours them; a silent absence does not.',
  },
  {
    title: 'The winning argument',
    story: 'You are losing a neighbour dispute over a hedge. You discover an old rule that would force them to tear down their child’s treehouse.',
    options: [
      { label: 'Use it', result: 'You win the hedge, and live beside an enemy for twenty years.' },
      { label: 'Mention the hedge again, leave the treehouse out', result: 'The hedge may take longer. The street stays a place you like coming home to.' },
      { label: 'Offer to pay half the hedge trimming', result: 'It costs you a little, and it is hard to stay angry at someone holding the other end of the ladder.' },
    ],
    strategy: 'You cannot exit this game: you live next door. Weapons used in a permanent game are pointed at your own future.',
    west: 'What is legal is the floor, not the ceiling. Using a child to win a hedge is treating a person as a tool.',
    east: 'A well-known Chinese story tells of a family who ended a wall dispute by giving up three feet of land. The neighbours, moved, gave three as well, and the alley is still named for it.',
  },
  {
    title: 'The small bribe',
    story: 'Working abroad, an official hints that a “gift” would speed up your permit. A local colleague shrugs: “It is just how it works.”',
    options: [
      { label: 'Pay, it is the culture', result: 'The permit arrives. So, next time, does a bigger hint, and you may have broken the law in two countries.' },
      { label: 'Refuse with a lecture', result: 'You are right, and the permit is now at the bottom of the pile.' },
      { label: 'Decline politely, ask for the official fee and a receipt', result: 'Slower. You gave them a graceful way to do the right thing, and you marked yourself as someone who does not pay.' },
    ],
    strategy: 'Whoever pays once is known as a payer. A firm, early, polite no is a reputation investment.',
    west: 'The rule of law only exists if people keep it when it is inconvenient.',
    east: 'Respect for local custom is not respect for corruption. Eastern traditions condemn it as sharply as Western ones: a gift that buys a duty is not a gift.',
  },
]
const at = ref(0)
const choice = ref<number>()
const go = (i: number) => {
  at.value = i
  choice.value = undefined
}
</script>

<template>
  <LabFrame title="Six dilemmas, three lenses">
    <div class="lab-row"><button v-for="(d, i) in dilemmas" :key="d.title" class="lab-btn" :class="{ on: i === at }" @click="go(i)">{{ i + 1 }}. {{ d.title }}</button></div>
    <p class="story">{{ dilemmas[at].story }}</p>
    <div class="opts"><button v-for="(o, i) in dilemmas[at].options" :key="o.label" class="lab-btn" :class="{ on: choice === i }" @click="choice = i">{{ o.label }}</button></div>
    <div v-if="choice !== undefined" aria-live="polite">
      <div class="lab-msg"><strong>What happens:</strong> {{ dilemmas[at].options[choice].result }}</div>
      <div class="lenses">
        <div><h4>♟️ Strategy</h4>{{ dilemmas[at].strategy }}</div>
        <div><h4>🏛️ Western lens</h4>{{ dilemmas[at].west }}</div>
        <div><h4>🏮 Eastern lens</h4>{{ dilemmas[at].east }}</div>
      </div>
      <div class="lab-row"><button v-if="at < dilemmas.length - 1" class="lab-btn primary" @click="go(at + 1)">Next dilemma →</button></div>
    </div>
  </LabFrame>
</template>

<style scoped>
.story { font-size: 17px; margin: 16px 0 !important; }
.opts { display: grid; gap: 8px; }
.lenses { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; }
.lenses > div { padding: 12px 14px; border-radius: 10px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); font-size: 14px; }
h4 { margin: 0 0 4px !important; font-weight: 600; }
</style>
