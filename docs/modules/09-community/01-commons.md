# The tragedy (and triumph) of the commons

> After this lesson you can explain why shared things get worn out, and use the rules that real communities have used to
> protect them.

## Why it matters

The office kitchen. Everyone uses it. Everyone would like it clean. By Thursday, something in the fridge has started its
own civilisation.

Nobody decided to have a horrible kitchen. "Everyone's job" became nobody's job.

## The tragedy

Imagine a village pasture that is open to all. Each farmer thinks: one more cow gives *me* all of the milk, while the
damage to the grass is shared by *everyone*. So each adds a cow. And another. Until there is no grass.

The ecologist Garrett Hardin made this story famous in 1968 as "the tragedy of the commons". Overfishing, traffic jams,
noisy trains and warming air all follow the same line.

For a long time people thought there were just two cures: a strong government, or dividing everything into private
property.

## The triumph

Then the political scientist Elinor Ostrom went and *looked*. She studied Swiss alpine meadows, Japanese village forests,
Spanish irrigation channels and fishing grounds. Many of these had been shared successfully for **hundreds of years**. In
2009 she became the first woman to receive the Nobel Prize in economics.

What did the successful ones have in common?

| Principle | In your shared kitchen |
| --- | --- |
| **Clear borders**: who belongs? | This shelf is for our team |
| **Rules that fit the place** | A rota that suits our shifts |
| **Users help make the rules** | We agreed on it together |
| **Someone keeps an eye on it** | We can all see the rota |
| **Small, growing consequences** | A joke first, a talk later |
| **A cheap way to settle quarrels** | Five minutes on Monday |

People are neither angels nor locusts. Give them a voice, clear rules and a way to see what is happening, and they can
look after things remarkably well.

::: tip 🏮 East meets West
Ostrom's examples came from both halves of the world. Japanese *iriai* commons had detailed village rules on who could cut
what, and when. Swiss villages limited the cows on the summer meadows by a rule that is centuries old: send up no more
cows than you can feed through the winter. Different cultures, same wisdom.
:::

## The big ones

For the planet, "users" are eight billion people who will never meet. It is harder, but the principles still help: visible
numbers, fair shares, rules made together, small steps repeated. Your own part matters twice, once for its direct effect,
and once because others see it and dare to follow.

## ▶ Walkthrough

<SequencePlayer
  title="The office kitchen gets a constitution"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'team', label: 'Colleagues', icon: '👥' },
    { id: 'kit', label: 'The kitchen', icon: '🍽️' },
  ]"
  :steps="[
    { from: 'team', to: 'kit', label: 'one more dirty cup', kind: 'error', say: 'Everyone leaves just one cup. For each person it is a small thing. For the sink, it is thirty cups.' },
    { from: 'you', to: 'team', label: 'sign: YOUR MOTHER DOES NOT WORK HERE', kind: 'error', say: 'Someone puts up an angry sign. Everybody thinks that it means somebody else.' },
    { from: 'you', to: 'team', label: 'Ten minutes on Monday?', say: 'You try something new. You invite people to make the rules together.' },
    { from: 'team', to: 'you', label: 'Rota in pairs, one day each', kind: 'res', say: 'They decide on pairs, one day each. It is their rule, so it is their kitchen.' },
    { from: 'you', to: 'kit', label: 'rota on the door', kind: 'event', say: 'The rota goes on the door. Now everybody can see whose day it is.' },
    { from: 'team', to: 'kit', label: 'Wednesday was forgotten', kind: 'error', say: 'On Wednesday someone forgets. That will always happen, and good systems expect it.' },
    { from: 'team', to: 'team', label: 'friendly joke, not a trial', kind: 'self', say: 'The first consequence is a friendly joke. It is enough.' },
    { from: 'kit', to: 'you', label: 'clean on Friday', kind: 'res', say: 'On Friday the kitchen is clean, with no boss, no cameras and no angry sign.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="CxC161GvMPc" title="What is the tragedy of the commons? - Nicholas Amendolare" author="TED-Ed" />

## Common pitfalls

::: warning The angry sign
Signs accuse everyone and reach no one. They also spread the message "people here don't care", which makes others care
less.
:::

::: warning Rules from above
Even good rules fail when those who must live with them had no say.
:::

## Try this week

Take one shared thing that is going downhill. Invite the users for ten minutes and ask: "What rule would we all keep?"

## Quiz

<Quiz :questions="[
  { q: 'Why does each farmer add one more cow?', options: ['The gain is theirs, and the damage is shared', 'They hate the others', 'They need the exercise'], answer: 0, explain: 'That gap between private gain and shared cost is the engine of the tragedy.' },
  { q: 'What did Elinor Ostrom show?', options: ['Commons always fail', 'Only governments can protect commons', 'Communities can manage commons well with good local rules'], answer: 2, explain: 'She studied real cases, some of them centuries old, and found shared principles.' },
  { q: 'Which first consequence for breaking a shared rule fits best?', options: ['Exclusion', 'A friendly reminder', 'None, ever'], answer: 1, explain: 'Start small and increase slowly. Most slips are forgetfulness, not ill will.' },
]" />

## Key takeaways

- Private gain plus shared cost wears out shared things.
- The tragedy is common, but not a law of nature.
- Clear borders, own rules, visibility, small consequences.
- Your visible contribution makes others braver.
