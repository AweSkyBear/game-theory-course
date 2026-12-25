# The stag hunt: daring to trust

> After this lesson you can tell a trust problem from a greed problem, and get people moving together.

## Why it matters

Everyone in the building wants a garden in the empty courtyard. Everyone says so on the stairs. Nobody
starts, because nobody wants to be the fool digging alone.

Nobody is selfish here. They are *unsure*.

## The story

The philosopher Jean-Jacques Rousseau described hunters who can catch a stag together. It takes all of
them. But any hunter can slip away and catch a hare alone. A hare is small and certain. A stag is large
and needs trust.

<PayoffMatrix
  title="Stag or hare"
  them="The others"
  :rows="['Hunt the stag', 'Catch a hare']"
  :cols="['Hunt the stag', 'Catch a hare']"
  :cells="[[[5, 5], [0, 2]], [[2, 0], [2, 2]]]"
  :notes="[['A feast for everybody.', 'You wait in the forest alone and go home hungry.'], ['They wait for you in vain.', 'Small, safe, a little sad.']]"
/>

Compare it with the prisoner's dilemma. There, you are tempted to cheat *even if* the other cooperates.
Here, if they join, you **want** to join. The only enemy is doubt.

## Greed or doubt? One question tells you

> "If you were sure that everyone else would, would you?"

- **"Yes, of course!"** You have a stag hunt. Work on *confidence*.
- **"Hmm, I might still skip it."** You have a prisoner's dilemma. Work on *rules and repetition*.

Using the wrong medicine backfires. Threatening people who are only unsure makes them less willing.

## How to build confidence

1. **Go first**, and be seen doing it.
2. **Make it small.** One afternoon, one flower bed.
3. **Make others visible.** "Ana and Ben are coming" is stronger than "please come".
4. **Ask one by one.** A message to everyone is a message to no one.
5. **Use a safe trigger.** "We only start if six people say yes." Then a yes is not risky.

::: tip 🏮 East meets West
Western culture celebrates the bold individual who steps forward. Many Asian village traditions
celebrate the shared effort itself, like *gotong royong* in Indonesia, where neighbours work together
on what no one could do alone. A stag hunt needs both: someone who dares, and a group that joins.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The courtyard garden"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'ana', label: 'Ana', icon: '👵' },
    { id: 'rest', label: 'Neighbours', icon: '🏘️' },
  ]"
  :steps="[
    { from: 'rest', to: 'rest', label: 'someone should start a garden', kind: 'self', say: 'For years the neighbours say that someone should start a garden. Everyone means it.' },
    { from: 'you', to: 'rest', label: 'poster: Garden day! All welcome!', kind: 'event', say: 'You hang up a poster for everyone. A message to everyone feels like a message to no one.' },
    { from: 'rest', to: 'you', label: 'nice idea... (nobody commits)', kind: 'error', say: 'People smile and wait to see who else is coming. Doubt wins.' },
    { from: 'you', to: 'ana', label: 'Would you do Saturday with me?', say: 'So you ask one person directly, for one small thing. Ana used to be a gardener.' },
    { from: 'ana', to: 'you', label: 'Yes, and I have tools', kind: 'res', say: 'Now you are two. That is a lot more than one.' },
    { from: 'you', to: 'rest', label: 'Ana and I start Saturday at 10', kind: 'event', say: 'Now you tell the others something different. It is happening, and here is who will be there.' },
    { from: 'rest', to: 'you', label: 'four more turn up', kind: 'res', say: 'Four neighbours come. They did not become braver, it became safer.' },
    { label: 'Next month it needs no poster', kind: 'note', say: 'People now expect each other to come. That expectation is what trust is made of.' },
  ]"
/>

## Common pitfalls

::: warning Shaming the hesitant
"Nobody here cares!" tells people that others won't come, which is exactly what they were afraid of.
Talk about who *is* in.
:::

::: warning Betting the house on trust
If failing would really hurt you, do not go all in on a hope. Start with a smaller stag.
:::

## Try this week

Ask the magic question about something that is stuck: "If you were sure the others would, would you?"

## Quiz

<Quiz :questions="[
  { q: 'What stops people in a stag hunt?', options: ['Doubt about whether others will join', 'The temptation to cheat', 'A lack of rules'], answer: 0, explain: 'Everyone prefers the joint result. They just need to believe that it will happen.' },
  { q: 'Which message works best to get volunteers?', options: ['“Why does nobody ever help?”', '“Everyone is welcome!”', '“Mia, Tom and I start at 10. Could you bring the ladder?”'], answer: 2, explain: 'It names people, shows that it is happening, and asks for something specific.' },
  { q: 'Your team would love to stop working late, if the others did too. Which medicine fits?', options: ['Punish those who work late', 'Agree on a shared start date, so that everyone knows it is happening', 'Do nothing, it is hopeless'], answer: 1, explain: 'This is doubt, not greed. A shared, visible start gives people confidence.' },
]" />

## Key takeaways

- Stag hunt: the best result needs trust, the safe one does not.
- Ask: "If you were sure the others would, would you?"
- Go first, start small, show who is in, ask one by one.
- Blame feeds doubt. Visible commitment feeds trust.
