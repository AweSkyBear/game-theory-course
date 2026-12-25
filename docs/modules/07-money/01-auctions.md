# Auctions & the winner's curse

> After this lesson you know why the winner often pays too much, and how to bid without regret.

## Why it matters

Six families bid on a house. Nobody knows what it is truly worth. Some guess too low, some too high. Who
wins? The one who guessed the **highest**.

Congratulations: you have just beaten five people who had good reasons to stop earlier.

## The winner's curse

When something is worth roughly the same to everyone but nobody knows exactly how much, the highest guess
tends to be an **overestimate**. So whoever wins tends to overpay. That is the **winner's curse**.

It appears in unexpected places:

- Bidding wars for houses and used goods
- Companies buying other companies
- Hiring a "star" whom everybody wants
- The cheapest builder, who won because they *under*-estimated the work

**The cure:** before you bid, ask, "If I win, what does that tell me? Would I still want it at that price,
knowing that all the others thought it was worth less?" Then lower your bid. The more rivals and the more
uncertainty, the lower.

## When you simply love it

If it is worth something *special to you* (your grandmother's clock, a flat next to your sister), the curse is
weaker. Your value does not depend on what others think. Then the rule is simple: **decide your true maximum
beforehand, and stop there.**

On many auction sites, where the winner pays about one step more than the second-highest bid, the best plan is
boringly easy: enter your real maximum once, and go for a walk.

## Auction fever

Auctions push emotional buttons: rivals, countdowns, "you've been outbid!". Suddenly you are no longer buying
a lamp. You are beating *kermit_1974*.

- Write down your maximum **before** you start.
- "Just €5 more" is how all the big mistakes begin.
- Losing an auction costs you nothing. Winning wrongly does.

::: tip 🏮 East meets West
The Dao De Jing says that whoever knows what is enough is rich. The Stoic Epictetus told his students to behave
as at a banquet: take politely what comes to you, and do not grab at what has passed. Both are excellent bidding
strategies.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Six bidders and one mystery"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'box', label: 'The unit', icon: '📦' },
    { id: 'riv', label: 'Five rivals', icon: '👥' },
  ]"
  :steps="[
    { from: 'you', to: 'box', label: 'quick peek: maybe 600?', say: 'A storage unit is up for auction. You peek inside, and guess that it is worth about six hundred.' },
    { from: 'riv', to: 'box', label: 'guesses: 310, 380, 420, 450, 490', say: 'Five others peek in as well. Their guesses are all lower than yours.' },
    { label: 'The true value is 440', kind: 'note', say: 'In truth it is worth four hundred and forty. On average, the group was about right. You were the optimist.' },
    { from: 'you', to: 'box', label: 'bid 560, and win!', kind: 'event', say: 'You bid five hundred and sixty, feel clever for staying below your guess, and win.' },
    { from: 'box', to: 'you', label: 'loss: 120', kind: 'error', say: 'You lose one hundred and twenty. You did not win because you knew more, but because you were the furthest off.' },
    { from: 'you', to: 'you', label: 'if I win, what does it mean?', kind: 'self', say: 'Next time you ask the key question first. If I win, it means that five people thought it was worth less.' },
    { from: 'you', to: 'box', label: 'bid 420 instead of 600', say: 'So you bid well below your guess. You will win less often.' },
    { label: 'Fewer wins, no regrets', kind: 'note', say: 'You win fewer auctions, and you come out ahead. That is a good trade.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="DkdiZr008HY" title="Game Theory 101 (#72): The Winner's Curse, Part 1" author="William Spaniel" />

## Common pitfalls

::: warning "Others want it, so it must be good"
Interest from others tells you something, but it also pushes the price past the sensible point. It is a reason
to be more careful, not less.
:::

::: warning Choosing the cheapest quote blindly
The lowest quote may come from someone who forgot half of the work. Ask what is included.
:::

## Try this week

Write a maximum on paper before your next purchase that has a countdown. Keep to it once. Notice how it feels.

## Quiz

<Quiz :questions="[
  { q: 'Why does the winner of an uncertain auction often overpay?', options: ['The highest bid usually comes from the most optimistic guess', 'Auctioneers cheat', 'Winners are careless with money'], answer: 0, explain: 'Even if all the guesses are honest, the top one is probably too high.' },
  { q: 'The number of rival bidders doubles. What should happen to your bid if the true value is the same for all?', options: ['Go up, to beat them', 'Stay the same', 'Go down, because winning now means a bigger overestimate'], answer: 2, explain: 'Winning against many means that you were the most optimistic of many. Be more careful.' },
  { q: 'On a site where you pay just above the second-highest bid, what is a good approach?', options: ['Raise your bid bit by bit until the end', 'Enter your true maximum once and leave', 'Bid double, to scare off others'], answer: 1, explain: 'You never pay more than you need to, and the fever has no chance.' },
]" />

## Key takeaways

- The most optimistic guess wins, so discount yours.
- Ask: "If I win, what does that tell me?"
- Set your maximum before the excitement starts.
- Losing an auction is free.
