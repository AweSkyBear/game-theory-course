# Chicken: how to stop a showdown

> After this lesson you can recognise a battle of pride and end it before both sides crash.

## Why it matters

Two cars meet on a narrow bridge. Either can reverse. Both sit there, horns blaring. Ten minutes later
they are still there, and neither can remember where they were in such a hurry to go.

Family quarrels, strikes and wars have all been this bridge.

## The game

Two drivers race towards each other. The first to swerve is "chicken". If one swerves, they lose a little
pride. If nobody does, they lose everything.

<PayoffMatrix
  title="The narrow bridge"
  :rows="['Give way', 'Push on']"
  :cols="['Give way', 'Push on']"
  :cells="[[[2, 2], [1, 3]], [[3, 1], [0, 0]]]"
  :notes="[['Both reverse, both laugh.', 'You wait thirty seconds. That is the whole cost.'], ['They wait thirty seconds.', 'Crash. Everyone loses the most.']]"
/>

The trap: each side wants the *other* to yield, so each tries to look like someone who never will. The
better both are at looking stubborn, the closer they get to the crash.

## Why we do not swerve

It is rarely about the bridge. It is about **face**: how we look to others and to ourselves. So the way
out is to make yielding *cheap in dignity*.

## Five exits

1. **Yield small things early and cheerfully.** "After you!" said first is generosity. Said last, it is
   defeat.
2. **Give them a golden bridge.** Let them step back without looking small: "You couldn't have known."
3. **Take turns.** You this time, me next time.
4. **Bring a neutral rule.** Whoever is closer to the end reverses. A coin. A mediator.
5. **Cool down.** Ask for a break *with a return time*: "Give me twenty minutes, then I'm back."

::: tip 🏮 East meets West
In many Asian cultures, protecting another person's *face* is a basic courtesy, and it is excellent
conflict technique. The Dao De Jing praises water, which yields at every stone and still reaches the sea.
The Western tradition adds something too: say plainly what you need. Yield on pride, not on what is
essential.
:::

## When not to yield

Yielding every time teaches others to push. Hold your ground, calmly, when:

- somebody's safety or dignity is at stake,
- it is the third time, not the first,
- the point really matters to you, and you have said so.

Holding your ground does not require shouting. "I'm not able to agree to that" is enough.

## ▶ Walkthrough

<SequencePlayer
  title="A Friday-night showdown"
  :actors="[
    { id: 'dad', label: 'Dad', icon: '👨' },
    { id: 'zoe', label: 'Zoe, 16', icon: '👧' },
  ]"
  :steps="[
    { from: 'dad', to: 'zoe', label: 'Home by ten. End of story.', say: 'Zoe has a party on Friday. Dad opens with a fixed position.' },
    { from: 'zoe', to: 'dad', label: 'Then I am not coming home at all!', kind: 'error', say: 'Zoe answers with a bigger one. Two cars are now facing each other on the bridge.' },
    { from: 'dad', to: 'dad', label: 'pride: I cannot back down now', kind: 'self', say: 'Dad feels that if he gives in now, he loses his authority. Zoe feels the same about her freedom.' },
    { from: 'dad', to: 'zoe', label: 'Give me 20 minutes. I will be back.', say: 'Dad takes a break and says when he will return. That is a pause, not an escape.' },
    { from: 'dad', to: 'zoe', label: 'I worry about the last bus. You?', say: 'He comes back with a worry instead of a wall, and asks for hers.' },
    { from: 'zoe', to: 'dad', label: 'Everyone laughs when I leave first', kind: 'res', say: 'Now the real game is on the table. For him it is safety. For her it is standing with her friends.' },
    { from: 'dad', to: 'zoe', label: 'Half past eleven, and I pick you up', say: 'He offers a later time and a lift. Her friends do not see her leave first, and he knows that she is safe.' },
    { from: 'zoe', to: 'dad', label: 'Deal. Park round the corner?', kind: 'res', say: 'Nobody won and nobody crashed. And parking round the corner costs Dad nothing at all.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="YNMkADpvO4w" title="Simulating the Evolution of Aggression" author="Primer" />

## Common pitfalls

::: warning Burning your own bridge
"It's me or the dog!" removes your own exit. Ultimatums turn a small disagreement into a game of chicken.
:::

::: warning Playing chicken with someone who likes crashing
Some people do not mind the crash. Do not try to out-stubborn them. Step off the road and get help.
:::

## Try this week

Yield one small thing early, with a smile. Notice what comes back.

## Quiz

<Quiz :questions="[
  { q: 'What makes people in a game of chicken refuse to yield?', options: ['The practical cost of yielding', 'Loss of face', 'They enjoy losing'], answer: 1, explain: 'Reversing takes thirty seconds. Feeling small lasts longer. So make yielding cheap in dignity.' },
  { q: 'What is a “golden bridge”?', options: ['A way for the other side to step back with dignity', 'A large bribe', 'A final ultimatum'], answer: 0, explain: 'You make the good choice easy to take without embarrassment.' },
  { q: 'When is yielding <strong>not</strong> wise?', options: ['When only your pride is involved', 'When it is the first time and the matter is small', 'When safety or dignity is at stake'], answer: 2, explain: 'Yield on pride, not on essentials. Then hold your ground calmly.' },
]" />

## Key takeaways

- In a showdown, both sides fear looking weak more than losing the point.
- Yield small things early. It is a gift then, and a defeat later.
- Build the other side a golden bridge.
- Hold firm on safety and dignity, without raising your voice.
