# Luck, risk & staying in the game

> After this lesson you can separate good decisions from good luck, and take risks that help you without risking ruin.

## Why it matters

Your neighbour put all of his savings into one tip and doubled them. Is he a genius? Your friend wore a seat belt, drove carefully
and was still hit. Was she careless?

We judge decisions by their results. But between decision and result sits **luck**.

## Four boxes

| | Good result | Bad result |
| --- | --- | --- |
| **Good decision** | Deserved success | Bad luck |
| **Bad decision** | Dumb luck | Deserved trouble |

The dangerous box is *dumb luck*, because it teaches you to do it again. And bad luck is painful because it tempts you to stop doing
the right thing.

So ask: **"Knowing what I knew then, would I decide the same way again?"**

## Expected value in one minute

A raffle ticket costs €5. There is a 1 in 100 chance to win €200. On average a ticket is worth €2. So it is a fun donation, not an
investment.

Multiply *how likely* by *how much*. A rough guess is good enough, and is better than your fear or your hope.

## Averages hide ruin

Now the crucial part. Russian roulette with a €1 million prize has a splendid *average* result. Nobody sane plays it. **When you
can be wiped out, the average means nothing**, because you are not there for the rest of the game.

In a well-known experiment, people received $25 and could bet on a coin that openly landed heads 60% of the time. The odds were on
their side! Yet **more than a quarter lost everything**. Most bet far too much at once. You can try it yourself in the
[lab](/modules/10-self/lab).

**Three rules:**

1. **Never risk what you cannot afford to lose**: health, home, freedom, good name, the people you love.
2. **Many small risks beat one giant one.** Apply for many jobs. Try small versions of ideas.
3. **Look for lopsided bets**: little to lose, much to win. Asking a question. Saying hello. Sending the application.

::: warning About gambling
In casinos and betting apps, the odds are *against* you and the design is meant to keep you there. The best strategy is not to play. If
it has stopped being fun, talk to someone. Help is available and it works.
:::

::: tip 🏮 East meets West
In an old Chinese tale, a farmer's horse runs away. "What bad luck!" say the neighbours. "Maybe", he says. It returns with wild horses.
"What luck!" "Maybe." His son breaks a leg while riding. "Bad luck!" "Maybe." Then the army comes for young men, and leaves the son at
home. The Stoics would nod: judge your choices, not the turns of fortune.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Good odds, bad bets"
  :actors="[
    { id: 'max', label: 'All-in Max', icon: '😎' },
    { id: 'coin', label: '60/40 coin', icon: '🪙' },
    { id: 'ida', label: 'Steady Ida', icon: '🧘' },
  ]"
  :steps="[
    { label: 'Both start with 100 points', kind: 'note', say: 'Max and Ida each have one hundred points, and a coin that wins sixty times out of a hundred.' },
    { from: 'max', to: 'coin', label: 'everything on heads!', say: 'Max thinks that with good odds you should go big. He bets everything.' },
    { from: 'coin', to: 'max', label: 'heads: 200', kind: 'res', say: 'Heads! Max has two hundred and feels like a genius. That is the dangerous box, dumb luck.' },
    { from: 'ida', to: 'coin', label: 'a fifth of what I have', say: 'Ida bets one fifth of what she has, each time.' },
    { from: 'coin', to: 'ida', label: 'tails: 80', kind: 'error', say: 'She loses, and has eighty. It is unpleasant, but not a disaster. She plays on.' },
    { from: 'max', to: 'coin', label: 'everything again!', say: 'Max puts everything on heads again.' },
    { from: 'coin', to: 'max', label: 'tails: 0', kind: 'error', say: 'Tails. Max has nothing, and the game is over for him, although the odds were with him all along.' },
    { from: 'coin', to: 'ida', label: 'slowly growing', kind: 'res', say: 'Ida is still playing. Over many flips the good odds have time to work for her.' },
    { label: 'First survive, then win', kind: 'note', say: 'The secret of good odds is to stay in the game long enough to enjoy them.' },
  ]"
/>

## Common pitfalls

::: warning "I have a system"
A few wins prove nothing. Ask how it would look if it were pure luck.
:::

::: warning Avoiding every risk
Never risking anything is also a bet: that nothing will change. Take small, survivable risks often.
:::

## Try this week

Make one lopsided bet: something with little to lose and much to win. Send that message.

## Quiz

<Quiz :questions="[
  { q: 'A friend drove home drunk and nothing happened. What was it?', options: ['A good decision', 'A bad decision with good luck', 'Proof that it is safe'], answer: 1, explain: 'Do not let a lucky result teach you a deadly lesson.' },
  { q: 'Why did many people lose everything with a coin that favoured them?', options: ['They bet too much at once', 'The coin was rigged against them', 'They bet too little'], answer: 0, explain: 'Once you have hit zero, good odds cannot help you.' },
  { q: 'Which is a “lopsided” bet that is worth taking?', options: ['Your savings on one tip', 'Texting while driving', 'Asking someone you admire for a coffee'], answer: 2, explain: 'The worst case is a polite no. The best case may change your life.' },
]" />

## Key takeaways

- Judge the decision by what you knew then, not by the result.
- Likelihood times size, roughly, beats gut feeling.
- Never bet what you cannot lose.
- Take many small, lopsided chances.
