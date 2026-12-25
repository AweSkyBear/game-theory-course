# Map your real game

> After this step you have a clear one-page picture of your situation, including the parts you would rather not see.

## Maya's map

First Maya wrote: *"Ruben is inconsiderate and drives me mad."* That is a judgement, not a map. Second try:

- **Situation:** "Ruben makes two or three loud calls a day at his desk. I lose focus and have not told him."
- **Players:** Maya, Ruben, his customers, their boss, and Maya's family, who hear about it every evening.
- **What she wants:** quiet mornings. Underneath: to feel that her work matters as well.
- **What he probably wants:** to look available to customers. He may be afraid of missing a call.
- **Moves:** she can speak, move, wear headphones, complain or stay silent. He can move, call elsewhere, plan his calls or carry on.
- **Shape:** repeated every day. And something uncomfortable: *he does not know there is a problem.*

That last line changed everything. For a year, she had been playing alone.

## Which game is it?

| If this sounds familiar… | …it may be | See |
| --- | --- | --- |
| "Neither of us wants to be the only one who gives" | Prisoner's dilemma | [02](/modules/02-cooperation/01-prisoners-dilemma) |
| "I would, if I knew that they would" | Stag hunt | [03](/modules/03-coordination/02-stag-hunt) |
| "Neither of us can back down" | Chicken | [03](/modules/03-coordination/03-chicken) |
| "We want to be together, but differently" | Film night | [08](/modules/08-relationships/01-couples) |
| "Everyone uses it, nobody cares for it" | Commons | [09](/modules/09-community/01-commons) |
| "They know something that I don't" | Hidden information | [05](/modules/05-signals/02-hidden-information) |
| "I keep sabotaging myself" | Future self | [10](/modules/10-self/01-future-self) |

It can be a mixture. Choose the one that explains the most.

## ▶ Walkthrough

<SequencePlayer
  title="Maya draws her map"
  :actors="[
    { id: 'maya', label: 'Maya', icon: '👩‍💻' },
    { id: 'rub', label: 'Ruben', icon: '🧔' },
    { id: 'cus', label: 'Customers', icon: '📞' },
  ]"
  :steps="[
    { from: 'cus', to: 'rub', label: 'phone rings', kind: 'event', say: 'Ruben’s phone rings. It is a customer, and he does not want to miss it.' },
    { from: 'rub', to: 'maya', label: 'loud call, 25 minutes', kind: 'error', say: 'He talks loudly for twenty-five minutes. Maya loses her thread.' },
    { from: 'maya', to: 'maya', label: 'he has no respect', kind: 'self', say: 'Maya tells herself a story. He has no respect for me.' },
    { from: 'maya', to: 'rub', label: 'loud sigh', say: 'She sighs. In her mind, that was a clear message.' },
    { from: 'rub', to: 'rub', label: 'she seems tired today', kind: 'self', say: 'In Ruben’s mind, she is tired. The signal never arrived.' },
    { label: 'The missing piece: he does not know', kind: 'note', say: 'While drawing the map, Maya sees it. In a whole year she has never once told him.' },
  ]"
/>

## Your turn

<StrategyPlanner part="map" />

## Check your map

- Could the other person read your first answer **without getting angry**? If not, make it more neutral.
- Did you give them a **sensible** reason for what they do?
- Is there someone who is affected but has no voice?

## Quiz

<Quiz :questions="[
  { q: 'Which description belongs on a map?', options: ['“He is selfish.”', '“He makes two or three loud calls a day.”', '“He does it on purpose.”'], answer: 1, explain: 'Describe what a camera would see. Motives are guesses, so mark them as guesses.' },
  { q: 'What did Maya discover?', options: ['Ruben did not know that there was a problem', 'Ruben hated her', 'She should resign'], answer: 0, explain: 'Hints often do not arrive. The other person cannot respond to a message they never received.' },
]" />

## Key takeaways

- Describe, do not judge.
- Give the other side a sensible reason.
- Look for the piece that you did not want to see.

Next: [Design a better move](/modules/12-capstone/02-design).
