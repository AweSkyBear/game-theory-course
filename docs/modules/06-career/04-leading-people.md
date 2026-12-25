# Leading people: trust, control & feedback

> After this lesson you can hand over work without hovering, give feedback that helps, and be the kind of boss people do their best for.

## Why it matters

You ask Dana to organise the customer day. Then you ask for daily updates, correct her invitation text and rebook the caterer. In the end, you
have done half of it yourself, and she has stopped having ideas.

You think, "Nobody here takes responsibility." She thinks, "Why bother? It will be changed anyway."

You may not be a manager. But everyone delegates sometimes: to a colleague, a builder, a babysitter or a teenager.

## The delegation game

Economists call this the **principal-agent problem**. One person wants something done, another does it, and the first can't see everything. The
boss chooses whether to trust or control. The employee chooses whether to care or coast.

<PayoffMatrix
  title="Trust or control"
  you="The boss"
  them="The employee"
  :rows="['Trust', 'Control']"
  :cols="['Care', 'Coast']"
  :cells="[[[4, 4], [0, 2]], [[3, 1], [2, 2]]]"
  :notes="[['Good work, few meetings, and pride on both sides.', 'The boss trusted, and was let down.'], ['Good work, but it feels like working in a cage.', 'Checklists on one side, the bare minimum on the other.']]"
/>

Press **Show best replies**. There are two stable outcomes. In one, trust and care feed each other. In the other, control and coasting do the
same. Each boss in the second one can truthfully say, "I *have* to control them", and each employee, "I'm *only* doing the minimum because of this."

In experiments, setting a minimum that people must deliver has sometimes led them to give **less** than when they were simply trusted. Control sends a
message: *I expect little of you.*

## Trust in steps

Trust doesn't mean closing your eyes. It means agreeing on the frame, and leaving the inside free.

| Hand over | Keep |
| --- | --- |
| **The goal**: "Customers leave knowing our three new products" | The reason why it matters |
| **The limits**: budget, date, what must not happen | Your availability for questions |
| **The how**: entirely theirs | Two agreed check-ins, not twenty |

Start with something small. If it goes well, make the next piece bigger. That is a [repeated game](/modules/02-cooperation/02-repeated-games) with rising
stakes.

## Feedback that arrives

Feedback is a signal, and it has to survive the noise of embarrassment.

1. **Soon and small.** Not once a year in a big parcel.
2. **What you saw, not who they are.** "The numbers on page 3 were from last year", not "You're careless".
3. **What it caused.** "The customer lost confidence."
4. **Then ask.** "How do you see it?" There may be a piece you are missing.
5. **Praise just as precisely.** "The way you calmed that caller down was excellent" beats "Good job!"

And ask for feedback yourself. If nobody ever contradicts you, you are not always right. You have made it expensive to tell you.

::: tip 🏮 East meets West
The Dao De Jing describes the best leader as one whose people hardly notice them. When the work is done, they say, "We did it ourselves." Western management at its
best adds clear agreements: who decides, what counts as success, and the right to disagree with the boss. Quiet leadership works best when the
frame is clear.
:::

## When something goes wrong

Your reaction to the first mistake decides whether you'll hear about the second. If the messenger is punished, the next problem will reach you late
and large. So: *first solve, then understand, then prevent.* Ask "What made this easy to get wrong?" before you ask "Who was it?"

Responsibility goes up and credit goes down. In front of others, say "that was my decision" when it fails, and "that was Dana" when it works.

## ▶ Walkthrough

<SequencePlayer
  title="Handing over the customer day, twice"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'dana', label: 'Dana', icon: '👩‍💼' },
    { id: 'day', label: 'Customer day', icon: '🎪' },
  ]"
  :steps="[
    { from: 'you', to: 'dana', label: 'It is yours. Update me every day!', say: 'You hand over the customer day, and ask for a report every single day.' },
    { from: 'you', to: 'day', label: 'rewrites text, rebooks caterer', kind: 'error', say: 'Then you rewrite her invitation and change the caterer. You mean well.' },
    { from: 'dana', to: 'dana', label: 'why bother?', kind: 'self', say: 'Dana learns that her ideas do not count. She now waits for instructions, and to you that looks like laziness.' },
    { label: 'Next year: a new frame', kind: 'note', say: 'A year later you try it differently. You decide on the frame, and leave the inside to her.' },
    { from: 'you', to: 'dana', label: 'Goal, budget, two check-ins', say: 'You agree on the goal, the budget and two check-ins. How she does it is up to her.' },
    { from: 'dana', to: 'you', label: 'The big hall is too expensive', kind: 'res', say: 'At the first check-in she brings you a problem early, because it is safe to do so.' },
    { from: 'you', to: 'dana', label: 'What would you do?', say: 'You are itching to solve it. You ask a question instead.' },
    { from: 'dana', to: 'day', label: 'holds it in the workshop', kind: 'event', say: 'She moves it to the workshop, where customers can touch the products. You would never have thought of that.' },
    { from: 'you', to: 'dana', label: 'to everyone: This was Dana', kind: 'res', say: 'It is a success, and in front of everyone you say whose work it was. Next year she will want to do it again.' },
  ]"
/>

## Common pitfalls

::: warning Delegating the blame
Handing over a task without the time, money or authority to do it is not trust. It is a trap with a friendly face.
:::

::: warning Trusting without ever looking
If you never check, honest people get no help and dishonest ones get no limits. Agree on the check-ins beforehand, and they won't feel like suspicion.
:::

## Try this week

Hand over one thing completely. Agree on the goal and a date. Then don't touch it, even if you'd do it differently.

## Quiz

<Quiz :questions="[
  { q: 'A boss controls everything because the team only does the minimum. The team only does the minimum because the boss controls everything. What is this?', options: ['Proof that the team is lazy', 'A stable outcome that both sides keep alive', 'A zero-sum game'], answer: 1, explain: 'Each side is giving a best reply to the other. Someone has to offer a small step of trust first.' },
  { q: 'Which is the best way to hand over a task?', options: ['Agree on goal, limits and check-ins, and leave the how open', 'Explain each step in detail', 'Say “do whatever you like” and disappear'], answer: 0, explain: 'A clear frame with freedom inside combines trust with safety.' },
  { q: 'Which feedback is most likely to help?', options: ['“You are not a team player.”', '“Good job!”', '“You interrupted Lin twice, and we never heard her idea. How did you see it?”'], answer: 2, explain: 'It is specific, names the effect and leaves room for their view.' },
]" />

## Key takeaways

- Trust and care feed each other. So do control and coasting.
- Give the goal and the limits, and leave the how to them.
- Feedback: soon, small, specific, and followed by a question.
- How you treat the first mistake decides whether you hear about the next.
