# Why fairness is strategic

> After this lesson you can propose splits that people accept, and understand why "logical" offers get
> thrown back.

## Why it matters

You and a friend sell old furniture together. You did the driving, they did the online ad. You keep €180
of the €200 and hand over €20. "Better than nothing", you think. They hand it back and never help you
again.

They just paid €20 to tell you something. It is worth listening.

## The ultimatum game

Two strangers, €100. One proposes a split. The other says yes or no. If the answer is no, **both get
nothing**.

Cold logic says: offer €1, since €1 beats zero. Real people do not play that way. In many experiments:

- The most common offers are around **40 to 50%**.
- Offers below about **20%** are often refused.

People will pay to refuse an insult. And because everyone knows it, most people offer something decent
from the start. A sense of fairness is a kind of armour.

Researchers have also played this game in small societies around the world. What counts as a fair offer
varied a lot, and tended to be higher where people cooperate and trade more in daily life. Fairness is
universal. *What looks fair* is learned.

## Three kinds of fair

Many quarrels are not fair against unfair. They are one kind of fair against another.

| Kind | Rule | Suits |
| --- | --- | --- |
| **Equal** | Everybody gets the same | Friends, splitting a cake |
| **Earned** | According to contribution | Work, business |
| **Needed** | According to need | Family, illness, crisis |

Before you argue about numbers, ask, "Which kind of fair are we using?"

::: tip 🏮 East meets West
Aristotle described justice as proportion: equals treated equally. The Ōmi merchants of Japan had a
principle now known as *sanpō yoshi*, "good for three sides": good for the seller, good for the buyer
and good for society. It is a fine final check on any deal.
:::

## The cake trick

One cuts, the other chooses. The cutter has every reason to cut fairly. You can use the same idea widely:
one plans the holiday routes, the other picks one. **Let the rule be fair, and nobody has to be a
saint.**

## ▶ Walkthrough

<SequencePlayer
  title="Splitting the furniture money"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'eli', label: 'Eli', icon: '🧑' },
  ]"
  :steps="[
    { label: 'Together you earned 200', kind: 'note', say: 'You and Eli sold furniture for two hundred euros. You did the driving, and Eli wrote the ad and answered forty messages.' },
    { from: 'you', to: 'eli', label: 'Here is 20 for you', say: 'You offer twenty. From your chair, driving was the real work.' },
    { from: 'eli', to: 'you', label: 'Keep it.', kind: 'error', say: 'Eli refuses. It is not about twenty euros. It is about what the offer says about you two.' },
    { from: 'you', to: 'you', label: 'which fair am I using?', say: 'You pause. You were thinking of earned, and you never asked how much work the ad was.' },
    { from: 'you', to: 'eli', label: 'How long did the ad take you?', say: 'You ask. It turns out that the messages took three evenings.' },
    { from: 'you', to: 'eli', label: 'Fuel first, then half each?', say: 'You suggest a rule instead of a number. First cover the fuel, then split equally.' },
    { from: 'eli', to: 'you', label: 'Perfect. Next month again?', kind: 'res', say: 'Eli agrees and suggests doing it again. The fair split was also the profitable one.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="meiU6TxysCg" title="Two Monkeys Were Paid Unequally: Excerpt from Frans de Waal's TED Talk" author="TED Blog Video" />

## Common pitfalls

::: warning "It's logical, they should accept"
If a perfectly logical offer keeps being refused, your table is missing a payoff. It is usually respect.
:::

::: warning Overvaluing your own work
We see all of our own effort and only a part of theirs. If two people each claim their honest share, it
often adds up to more than 100%. Assume that you are missing some of theirs.
:::

## Try this week

Next time you split something, ask first: "What feels fair to you?"

## Quiz

<Quiz :questions="[
  { q: 'Why do people refuse a small offer in the ultimatum game, although it costs them?', options: ['They cannot count', 'They would rather pay than accept an insult', 'They misunderstand the rules'], answer: 1, explain: 'Respect is a payoff. Refusing also teaches others not to try it again.' },
  { q: 'Two siblings argue about an inheritance. One cared for the parents for years, the other says “half each”. What is really going on?', options: ['One of them is greedy', 'There is no solution', 'They are using two different kinds of fair'], answer: 2, explain: 'Earned against equal. Naming that openly is far more useful than accusing each other.' },
  { q: 'Why does “one cuts, the other chooses” work so well?', options: ['The rule makes fairness the cutter’s best reply', 'It depends on both being generous', 'It is faster'], answer: 0, explain: 'A good rule makes being fair the smart choice, so nobody needs to be a hero.' },
]" />

## Key takeaways

- People pay to punish unfairness. Plan for it, and respect it.
- Equal, earned, needed: agree on the kind of fair before the numbers.
- We underestimate the work of others.
- Good rules make fairness easy.
