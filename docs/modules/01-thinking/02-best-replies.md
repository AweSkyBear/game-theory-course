# Best replies & stable outcomes

> After this lesson you can predict where a situation will settle, and explain why it stays there even
> when everybody dislikes it.

## Why it matters

At a concert, someone in the front row stands up. The person behind stands to see. Then the next row.
Ten minutes later everyone is standing, nobody sees better than before, and everyone's feet hurt.

No one is stupid and no one is evil. Each person gave a sensible answer to what the others did. To
change it, you need to understand it.

## Best reply

A **best reply** is the move that serves you best *given what the other side does*. Not in general.
Given that.

Sometimes one move is best whatever they do. That is a **dominant** move. Wearing a seat belt is one:
good if others drive well, even better if they do not. When you have a dominant move that hurts nobody,
stop worrying and make it.

## Stable outcomes (Nash equilibrium)

When everyone is giving a best reply to everyone else, nobody wants to change *alone*. The situation is
**stable**. This is called a **Nash equilibrium**, after the mathematician John Nash.

Two very important warnings:

- **Stable does not mean good.** The standing concert is stable.
- **There can be more than one.** Everyone sitting is stable-ish too, if standing alone earns you angry
  looks.

<PayoffMatrix
  title="Phones at dinner"
  them="Your partner"
  :rows="['Phone away', 'Phone out']"
  :cols="['Phone away', 'Phone out']"
  :cells="[[[4, 4], [0, 2]], [[2, 0], [2, 2]]]"
  :notes="[['A real conversation.', 'You sit there watching someone scroll.'], ['They watch you scroll.', 'Two people, two screens. Not awful, not dinner.']]"
/>

Press **Show best replies**. Both "phones away" and "phones out" are stable. If they scroll, you may as
well scroll. If they are present, being present is nicer. Same couple, same love, two possible
evenings.

## How to leave a bad stable outcome

Since nobody gains by moving alone, you need one of these:

1. **Move together.** "Shall we both put them in the drawer?"
2. **Change the payoffs.** Make the good choice easier or the bad one more awkward.
3. **Go first, visibly,** when the cost is small. Someone has to sit down.

::: tip 🏮 East meets West
Western self-help often says "just change yourself". The Confucian tradition adds that habits live in
shared *rituals* (*li*): greetings, meals, small ceremonies. A phone drawer is a tiny ritual, and
rituals move everyone at once.
:::

## ▶ Walkthrough

<SequencePlayer
  title="From two screens to one conversation"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'p', label: 'Partner', icon: '🧑' },
  ]"
  :steps="[
    { from: 'p', to: 'p', label: 'scrolls at dinner', kind: 'self', say: 'Your partner checks a message at dinner, and keeps scrolling.' },
    { from: 'you', to: 'you', label: 'scrolls too', kind: 'self', say: 'Your best reply to someone scrolling is to scroll as well. Sitting there alone feels worse.' },
    { label: 'Stable, but nobody chose it', kind: 'note', say: 'Now both of you are giving a best reply. That is a stable outcome, and neither of you really wanted it.' },
    { from: 'you', to: 'p', label: 'You are ALWAYS on that thing', kind: 'error', say: 'Blame is tempting. But it does not change the best reply, it only makes dinner worse.' },
    { from: 'you', to: 'p', label: 'Shall we both use the drawer?', say: 'A joint move works better. You are not asking them to move alone.' },
    { from: 'p', to: 'you', label: 'Deal. Ten minutes first?', kind: 'res', say: 'They bargain a little, which is a good sign. People keep agreements they helped to shape.' },
    { label: 'A new stable outcome', kind: 'note', say: 'Now being present is the best reply to being present. The good outcome holds itself up.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="MknV3t5QbUc" title="Game theory challenge: Can you predict human behavior? - Lucas Husted" author="TED-Ed" />

## Common pitfalls

::: warning Thinking "stuck" means "nobody cares"
In a bad stable outcome, everyone may care and still not move, because moving alone is costly. Ask,
"Would you, if everyone did?" You will be surprised how often the answer is yes.
:::

::: warning Expecting people to be calculators
Real people are not perfectly rational. They are tired, proud and generous. Use the prediction as a
starting guess, then watch what actually happens.
:::

## Try this week

Find one "standing concert" in your life: late-night work emails, expensive presents, long meetings.
Ask one other person whether they would like to sit down too.

## Quiz

<Quiz :questions="[
  { q: 'A Nash equilibrium is an outcome in which…', options: ['everyone is happy', 'nobody can do better by changing only their own move', 'the total payoff is as high as possible'], answer: 1, explain: 'It is about stability, not quality. Many bad situations are very stable.' },
  { q: 'What is a dominant move?', options: ['One that is best for you whatever the others do', 'One that controls the other person', 'The first move'], answer: 0, explain: 'It has nothing to do with dominating people. It just means that you need not guess what they will do.' },
  { q: 'Your team sends emails at midnight and everyone hates it. What is most likely to work?', options: ['Quietly stop on your own and hope', 'Complain about the worst offender', 'Propose a shared rule: nothing after 7 pm unless urgent'], answer: 2, explain: 'Moving alone is costly here. A shared rule moves everybody at once.' },
]" />

## Key takeaways

- A best reply is your best move *given* theirs.
- A stable outcome is one where nobody gains by changing alone.
- Stable is not the same as good.
- Leave a bad one by moving together, changing payoffs, or going first when it is cheap.
