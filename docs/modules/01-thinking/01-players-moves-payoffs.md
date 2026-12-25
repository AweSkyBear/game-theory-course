# Players, moves & payoffs

> After this lesson you can describe any everyday conflict as a small game, and spot the piece you
> were missing.

## Why it matters

Your colleague Nina never answers your messages before noon. You decide that she is rude. You write
sharper messages. She answers even later.

Now look from her chair. Her manager judges her on finishing reports by noon. Every message is an
interruption with a cost. She is not playing against you. She is playing a different game, and you are
the noise in it.

Send her one summary at noon, and the "rude" person vanishes.

## Players: who is really in this?

List everyone whose choice changes the result. People often forget:

- **The person behind the person**: the boss, the partner at home, the parent.
- **Future you**, who has to live with the result.
- **The audience**. A teenager arguing in front of friends is playing for the friends.

## Moves: more than two

Under stress we see two options: fight or give in. There are almost always more:

- Ask a question.
- Wait a day.
- Change *when*, *where* or *with whom* the conversation happens.
- Offer a trade.
- Walk away kindly.

::: tip 🌍 Real life
Your child refuses a coat. Moves are not just "force" or "give up". "Do you want to wear it or carry
it?" is a new move, and it usually ends the war.
:::

## Payoffs: what they actually want

Payoffs are what people care about, not what they *should* care about. Four things hide behind most
demands:

| They say | They may want |
| --- | --- |
| "I need it by Friday!" | Not to look bad on Monday |
| "You never call." | To know that they matter to you |
| "It's the principle." | Respect, or an apology |
| "Whatever you like." | To avoid being blamed for the choice |

You do not have to agree with someone's payoffs. You only have to **see** them.

::: tip 🏮 East meets West
Sun Tzu wrote that knowing yourself *and* the other side is what keeps you out of danger. Adam Smith,
in *The Theory of Moral Sentiments*, asked us to look at ourselves through the eyes of an impartial
spectator. Both are asking you to change chairs.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The late replies, seen from both chairs"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'nina', label: 'Nina', icon: '👩‍💼' },
    { id: 'boss', label: 'Her manager', icon: '🧑‍💼' },
  ]"
  :steps="[
    { from: 'you', to: 'nina', label: 'quick question at 9:05', say: 'You send Nina a question at five past nine. You need the answer to go on.' },
    { from: 'nina', to: 'nina', label: 'no reply', kind: 'self', say: 'Nina sees it and does not answer. From your chair, it feels rude.' },
    { from: 'you', to: 'nina', label: 'Hello??', kind: 'error', say: 'You write again, sharper. In your story, she is the problem.' },
    { label: 'Now change chairs', kind: 'note', say: 'Let us draw the part of the game that you could not see.' },
    { from: 'boss', to: 'nina', label: 'report due at noon, daily', kind: 'event', say: 'Every day, her manager expects a report by noon. This is the game Nina is really playing in the morning.' },
    { from: 'you', to: 'you', label: 'what would I do in her place?', say: 'With her deadline and her boss, you would mute the messages as well.' },
    { from: 'you', to: 'nina', label: 'When is a good time for questions?', say: 'So you try a new move. Instead of pushing harder, you ask.' },
    { from: 'nina', to: 'you', label: 'After twelve, I am all yours', kind: 'res', say: 'She is relieved. Same people, same workload, and a completely different game.' },
  ]"
/>

## Common pitfalls

::: warning Explaining behaviour by character
"He's lazy" ends your thinking. "What makes this the easiest choice for him?" starts it. Look at the
situation first, the personality second.
:::

::: warning Assuming they see your payoffs
People cannot respond to a need you never mentioned. Say it plainly, once, without drama.
:::

## Try this week

Pick one person who annoys you. Write down three things they might be getting out of the behaviour. Do
nothing else. Notice whether your irritation changes.

## Quiz

<Quiz :questions="[
  { q: 'A teenager is rude to you only when friends are around. Which missing piece explains it best?', options: ['A missing move', 'A missing player: the audience', 'They are a bad person'], answer: 1, explain: 'The friends are part of the game. Move the conversation somewhere private and the payoffs change.' },
  { q: 'What are payoffs?', options: ['Whatever people actually care about in the result', 'Only money', 'What people ought to want'], answer: 0, explain: 'Payoffs include time, pride, peace and love. Using what they should want leads to wrong predictions.' },
  { q: 'You see only two options: fight or give in. What is the best next step?', options: ['Pick the braver one', 'Give in, for harmony', 'Look for more moves, such as asking, waiting or trading'], answer: 2, explain: 'Two options usually means that stress has narrowed your view, not that only two exist.' },
]" />

## Key takeaways

- Describe the game before judging the person.
- Look for hidden players: bosses, audiences, your future self.
- There is nearly always a third move.
- You do not have to share someone's payoffs to understand them.
