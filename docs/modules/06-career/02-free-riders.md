# Teams & free riders

> After this lesson you can design teamwork so that good people stay motivated and coasters start to
> contribute.

## Why it matters

Four students share one grade. Two do the work, one makes slides at midnight, and one contributes a
thumbs-up emoji. Next time, the two hard workers do a little less. By the third project, everybody is
waiting for everybody else.

## The public goods game

A team result is a **public good**: everybody enjoys it, whoever did the work. So each person is quietly
tempted to **free-ride**.

In experiments, people usually start out generous. Then they see others giving less, and pull back. Within
a few rounds, giving has fallen a lot. The important finding: most people are not selfish. They are
**conditional cooperators**. They give *if others give*. What kills teams is not a lack of kindness. It is
the feeling of being the fool.

## What keeps cooperation alive

| Lever | How it looks at work |
| --- | --- |
| **Small teams** | Four instead of nine; nobody can hide |
| **Visible work** | A shared board: who does what, by when |
| **Own pieces** | One name for each task, never "the team" |
| **Early talk** | Agree on what "good" means before you start |
| **Thanks** | Notice contributions in public |
| **Mild consequences** | A quick word early, not an explosion late |

In experiments where people could respond to free riders, even at a cost to themselves, contributions
often rose and stayed high. In life the response should be small, early and respectful.

::: tip 🏮 East meets West
Western teams often motivate through individual goals and recognition. Many East Asian teams motivate through
belonging: not letting the group down. Each has a shadow, selfishness in one and silent overwork in the
other. Clear personal tasks *and* a real "we" beat either alone.
:::

## Talking to a free rider

First check your table. Are they lazy, or lost, ill, unsure what is wanted, or doing work you do not see?
Then:

1. Say what you observe: "The last two parts came in late."
2. Say the effect: "Priya had to work on Sunday."
3. Ask: "What's going on?"
4. Agree on one concrete thing with a date.

## ▶ Walkthrough

<SequencePlayer
  title="Rescuing a group project"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'team', label: 'Priya, Marco', icon: '👥' },
    { id: 'sam', label: 'Sam', icon: '🧑‍🎤' },
  ]"
  :steps="[
    { from: 'you', to: 'team', label: 'Let us all just do our best!', say: 'The project starts with good will and no plan. Everyone means well.' },
    { from: 'sam', to: 'team', label: '👍', kind: 'error', say: 'After a week, Sam has contributed one emoji.' },
    { from: 'team', to: 'team', label: 'why should we work so hard?', kind: 'self', say: 'Priya and Marco notice, and slow down. They are not lazy. They do not want to be the fools.' },
    { from: 'you', to: 'sam', label: 'Your part is missing. All okay?', say: 'You talk to Sam in private. You describe what you see, and you ask.' },
    { from: 'sam', to: 'you', label: 'I did not know what to do', kind: 'res', say: 'Sam was lost and too embarrassed to say so. It happens more often than laziness.' },
    { from: 'you', to: 'team', label: 'Board: one task, one name, one date', kind: 'event', say: 'You suggest a simple board. Each task gets one name and one date, visible to all.' },
    { from: 'sam', to: 'team', label: 'interviews done, notes are up', kind: 'res', say: 'Sam gets the interviews, which suit him well, and delivers on time.' },
    { from: 'team', to: 'sam', label: 'These are great!', kind: 'res', say: 'The others see it and say so. Now that everyone gives, everyone wants to give.' },
  ]"
/>

## Common pitfalls

::: warning Rescuing in silence
If you always finish other people's work at midnight, you make free-riding the best reply. Let a small gap
become visible early, while it is still cheap to fix.
:::

::: warning Punishing the whole group
"Because of *some* people, everyone will now…" punishes your best people and changes nothing.
:::

## Try this week

In one shared task, put one name and one date on every item. Watch what changes.

## Quiz

<Quiz :questions="[
  { q: 'What are most people in group projects?', options: ['Conditional cooperators: they give if others give', 'Free riders by nature', 'Willing to give whatever happens'], answer: 0, explain: 'That is good news. Show them that others contribute, and most will too.' },
  { q: 'Which step prevents most free-riding?', options: ['A motivating speech', 'Bigger teams', 'Clear, visible tasks with one name on each'], answer: 2, explain: 'Visibility removes the hiding place, and it removes the fear of being the only one working.' },
  { q: 'A teammate is not delivering. What comes first?', options: ['Tell the boss', 'Ask privately what is going on', 'Do their part yourself'], answer: 1, explain: 'You may be missing something. A private question is cheap and often solves it.' },
]" />

## Key takeaways

- Shared results tempt people to coast.
- Most people give if others give, so show that they do.
- Small teams, visible tasks, one name each, early talks.
- Ask before you judge, and do not rescue in silence.
