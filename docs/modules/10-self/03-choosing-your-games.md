# Choosing which games to play

> After this lesson you can tell games that make you grow from games that use you up, and leave without drama.

## Why it matters

Two colleagues compete for years to be the last one in the office. One of them finally "wins". He gets a bigger desk. His children have
learned to stop asking when he is coming home.

He played brilliantly. It was the wrong game.

## Three questions about any game

1. **What does winning really give me?** Would I still want it if nobody ever knew?
2. **What does playing cost me?** Time, sleep, honesty, people.
3. **Who am I becoming while I play?** You turn into what you practise.

## Finite and infinite games

The philosopher James Carse distinguished two kinds. **Finite games** are played to win: a match, an exam, an election. **Infinite
games** are played to *keep playing*: friendship, marriage, learning, health, a community.

Many misfortunes come from playing an infinite game as though it were finite. No one *wins* a marriage. You cannot *finish* being
healthy.

## Status: the race that has no finish

Status is zero-sum: for someone to be above, someone has to be below. And there is always someone above. Not every status race can be
avoided, but you can:

- **Choose your crowd.** We compare ourselves with whoever is near. Choose people whose *values* you would like to catch.
- **Compete with yesterday's you.**
- **Seek mastery**, which has no losers. Your learning the piano makes nobody worse at it.

::: tip 🏮 East meets West
Epictetus: some things are up to us, others are not. The Bhagavad Gita (2.47): you have a right to your action, not to its fruits. And the
Japanese ideal of the *shokunin*, the craftsperson, is devotion to doing the work well for its own sake and for those it serves. In all
three, your effort is the part of the game that you truly own.
:::

## Leaving well

Quitting has a bad name. But staying only because you have already put in so much is the **sunk cost** trap. What is spent is spent. Ask:
**"If I were not in this already, would I enter today?"**

If the answer is no:

1. Finish or hand over what you promised.
2. Say it early and in person.
3. Thank people, and burn nothing.

## ▶ Walkthrough

<SequencePlayer
  title="Leaving a race that nobody needs"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'race', label: 'Overtime race', icon: '🏢' },
    { id: 'home', label: 'Home', icon: '🏡' },
  ]"
  :steps="[
    { from: 'race', to: 'you', label: 'whoever stays longest wins', kind: 'event', say: 'At your office, whoever stays latest seems to win. Nobody ever decided on this.' },
    { from: 'you', to: 'race', label: 'one more hour', say: 'You stay an hour longer. The others respond, and stay longer too.' },
    { from: 'home', to: 'you', label: 'dinner without you, again', kind: 'error', say: 'At home there is dinner without you. This cost does not appear on any scoreboard at work.' },
    { from: 'you', to: 'you', label: 'would I enter this race today?', kind: 'self', say: 'You ask the exit question. If I were not already in this race, would I sign up for it today?' },
    { from: 'you', to: 'race', label: 'agree on results, not on hours', say: 'You do not slam the door. You agree with your boss on what results matter.' },
    { from: 'you', to: 'race', label: 'leave at 5:30, work done', kind: 'res', say: 'Then you leave at half past five with the work done. The first week feels strange.' },
    { from: 'race', to: 'you', label: 'Can we do that too?', kind: 'res', say: 'In the second week, a colleague asks whether that is allowed. Someone had to sit down first.' },
    { from: 'you', to: 'home', label: 'What are we cooking?', kind: 'res', say: 'And at home, there is a game that you never want to finish.' },
  ]"
/>

## Common pitfalls

::: warning Quitting whenever it gets hard
Everything worthwhile has a dull middle. Ask whether the *game* is wrong or only the *day*. Do not decide on a bad day.
:::

::: warning Looking down on other people's games
Someone else may love the race that you left. Leave without a sermon.
:::

## Try this week

Name one race that you are in. Ask: "Would I enter it today?"

## Quiz

<Quiz :questions="[
  { q: 'Which is an “infinite” game?', options: ['A chess match', 'A job interview', 'A friendship'], answer: 2, explain: 'The aim is not to win it, but to keep it going well.' },
  { q: 'You are halfway through a course that you hate and no longer need. What matters for the decision?', options: ['What the rest will cost and give you', 'How much you have already paid', 'What people will say'], answer: 0, explain: 'What is spent is spent either way. Only the future is still open.' },
  { q: 'Why is chasing status so tiring?', options: ['It is forbidden', 'There is always someone above you', 'It needs talent'], answer: 1, explain: 'Status is relative, so the race has no finish. Mastery and care have no such problem.' },
]" />

## Key takeaways

- First choose the game, then play it well.
- Do not play infinite games as though you could win them.
- Ignore sunk costs: "Would I enter today?"
- Own your effort, and let go of the rest.
