# The prisoner's dilemma

> After this lesson you can recognise the most famous trap in game theory, and name four ways out.

## Why it matters

Two shops on the same street. Both would do fine with normal hours. One opens on Sunday to win
customers, so the other must open too. Now both work seven days a week for the same total sales.

Everyone made a sensible choice. Everyone is worse off.

## The original story

Two suspects are held in separate rooms. Each is offered a deal: betray your partner and get a lighter
sentence. If both stay silent, both get a short sentence. If both betray, both get a long one. If only
one betrays, the betrayer goes free and the silent one pays heavily.

Whatever the other does, betraying is better *for you*. So both betray, and both do worse than if they
had stayed silent.

## The everyday version

<PayoffMatrix
  title="Two shops"
  you="Your shop"
  them="Their shop"
  :rows="['Close Sundays', 'Open Sundays']"
  :cols="['Close Sundays', 'Open Sundays']"
  :cells="[[[3, 3], [0, 5]], [[5, 0], [1, 1]]]"
  :notes="[['Both families get a day of rest.', 'They take your Sunday customers.'], ['You take their Sunday customers.', 'Same customers as before, spread over seven tired days.']]"
/>

You have a prisoner's dilemma when all three are true:

1. We are **both better off** if we both cooperate.
2. Each of us is **tempted** to take advantage.
3. Each of us **fears** being the only one who cooperates.

Look around: doping in sport, office overtime, arms races, two people waiting for the other to say
sorry.

## Four ways out

The trap is in the *structure*. So change the structure.

| Way out | Example |
| --- | --- |
| **Repeat it** | You will meet again, so cheating has a price tomorrow |
| **Talk and promise** | "If you close on Sundays, I will too", then keep it |
| **Change the payoffs** | A shared rule, a contract, a law about opening hours |
| **Care** | If their loss hurts you, the temptation shrinks |

::: tip 🏮 East meets West
The West built strong tools for the third way: contracts, courts, fair rules for strangers. Confucian
thought invested in the fourth: shape people's character and relationships so that they feel ashamed to
cheat. The Analects argue that if people are led only by punishment they will dodge it, but if led by
virtue they will develop a sense of shame and correct themselves. A healthy society needs both.
:::

## ▶ Walkthrough

<SequencePlayer
  title="Two shops, one trap"
  :actors="[
    { id: 'a', label: 'Your shop', icon: '🥖' },
    { id: 'c', label: 'Customers', icon: '👥' },
    { id: 'b', label: 'Their shop', icon: '🧀' },
  ]"
  :steps="[
    { label: 'Both closed on Sundays', kind: 'note', say: 'Two shops share a street. Both close on Sundays, and both make a decent living.' },
    { from: 'b', to: 'c', label: 'Now open on Sundays!', kind: 'event', say: 'Business is slow, so the other shop opens on Sunday. It is tempting and perfectly legal.' },
    { from: 'c', to: 'b', label: 'Sunday shoppers go there', kind: 'error', say: 'Your Sunday shoppers go there. You lose sales without having done anything wrong.' },
    { from: 'a', to: 'c', label: 'We are open too!', kind: 'event', say: 'Your best reply is to open as well. Now you win back your customers.' },
    { label: 'Same sales, seven working days', kind: 'note', say: 'Total sales are the same as before. But both families have lost their day of rest.' },
    { from: 'a', to: 'b', label: 'Coffee? This is silly for us both', say: 'You walk across the street. The trap depends on silence, so talking is the first way out.' },
    { from: 'b', to: 'a', label: 'We take turns: one Sunday each', kind: 'res', say: 'They agree to alternate Sundays. Customers are served every week, and everyone gets rest.' },
    { label: 'They will meet again tomorrow', kind: 'note', say: 'No court enforces this. It holds because they see each other every day, and breaking it would cost more than one good Sunday.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="t9Lo2fgxWHw" title="The Prisoner's Dilemma" author="This Place" />

## Common pitfalls

::: warning Cooperation can also be wrong
Two shops agreeing on opening days is neighbourly in many places. Two shops secretly agreeing to raise
*prices* is a cartel: illegal, and the customers pay. Always ask who is outside the room.
:::

::: warning Seeing it everywhere
Not every conflict is a prisoner's dilemma. If you would happily cooperate as soon as you *knew* that
the other would, it is a trust problem, a [stag hunt](/modules/03-coordination/02-stag-hunt), and
much easier to solve.
:::

## Try this week

Find one place where both sides are "opening on Sundays". Be the one who suggests coffee.

## Quiz

<Quiz :questions="[
  { q: 'Why do both sides end up worse off in a prisoner’s dilemma?', options: ['Because taking advantage is tempting for each, whatever the other does', 'Because they are irrational', 'Because they are bad people'], answer: 0, explain: 'Each choice makes sense alone. Together they produce a result that nobody wanted.' },
  { q: 'Which of these is <strong>not</strong> a way out?', options: ['Expecting to meet again', 'A rule that both accept', 'Trying harder to win this round'], answer: 2, explain: 'Playing the trap harder only deepens it. You have to change the structure.' },
  { q: 'Two rival bakeries secretly agree to double the price of bread. This is…', options: ['Healthy cooperation', 'A cartel that harms customers', 'A stag hunt'], answer: 1, explain: 'Cooperation between two can be a harm to a third. Count the people who are not at the table.' },
]" />

## Key takeaways

- Sensible individual choices can add up to a bad result for everyone.
- Signs: mutual benefit, temptation, and fear of being the only honest one.
- Four ways out: repeat, talk and promise, change the payoffs, care.
- Check who pays for your cooperation.
