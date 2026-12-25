# The game against your future self

> After this lesson you can build good habits by changing the game, instead of hoping for more willpower.

## Why it matters

Evening You sets the alarm for six, full of plans. Morning You hits snooze. Evening You eats crisps. Morning You pays the
bill.

It is as if several people shared one body, and they do not get along. Seen this way, a bad habit is a **prisoner's dilemma
with yourself**: each day's self takes a little for itself, and all of them end up worse off.

## Why now always wins

The present is loud. €50 today feels better than €60 next month. But ask about twelve months against thirteen months, and most
people happily wait. We are not simply impatient. We are impatient *when it is now*. Economists call this **present bias**.

So do not fight it at the moment it is strongest. **Decide early, when you are wise, and make it easy later.**

## Five moves for cooperating with yourself

1. **Close the door early.** Automatic saving on payday. No crisps in the house.
2. **Shrink the first step.** One push-up. One sentence. Starting is the hard part.
3. **Tie it to something.** "After I make coffee, I write for five minutes."
4. **Bring the reward forward.** Your favourite podcast *only* while running.
5. **Never miss twice.** One miss is noise. Two is the beginning of a new habit. (Yes, that is generous tit for tat, with
   yourself.)

::: tip 🏮 East meets West
*Kaizen*, the Japanese idea of continuous small improvement, trusts tiny steps repeated daily. The Dao De Jing says that a journey
of a thousand miles begins beneath your feet. Aristotle taught that we become just by doing just things: character is a habit.
They agree that you do not *find* yourself. You practise yourself.
:::

## Be kind to the one who slipped

People often think that being hard on themselves keeps them disciplined. Often it does the opposite: shame makes you want comfort,
and comfort is in the fridge. Speak to yourself as you would to a good friend who slipped: honestly, and on their side.

## ▶ Walkthrough

<SequencePlayer
  title="Evening You and Morning You make peace"
  :actors="[
    { id: 'eve', label: 'Evening You', icon: '🌙' },
    { id: 'phone', label: 'The phone', icon: '📱' },
    { id: 'mor', label: 'Morning You', icon: '🥱' },
  ]"
  :steps="[
    { from: 'eve', to: 'mor', label: 'You will get up at six!', say: 'Evening You makes big plans, for somebody else to carry out.' },
    { from: 'phone', to: 'eve', label: 'one more video', kind: 'error', say: 'Then the phone offers one more video. It is after midnight.' },
    { from: 'mor', to: 'mor', label: 'snooze, snooze, snooze', kind: 'self', say: 'Morning You has slept for five hours, and does the sensible thing. Snooze.' },
    { label: 'Not weakness, bad design', kind: 'note', say: 'Neither of them is lazy. The game is badly designed. So change the game.' },
    { from: 'eve', to: 'phone', label: 'charger moves to the kitchen', kind: 'event', say: 'Evening You puts the charger in the kitchen. This is decided at eight, while you are still wise.' },
    { from: 'eve', to: 'mor', label: 'clothes ready, coffee ready', kind: 'res', say: 'And lays out clothes and coffee. It is a small present for Morning You.' },
    { from: 'phone', to: 'mor', label: 'alarm rings, in the kitchen', kind: 'event', say: 'At half past six the alarm rings in the kitchen. To turn it off, you have to get up.' },
    { from: 'mor', to: 'eve', label: 'Thank you!', kind: 'res', say: 'Morning You smells the coffee and says thank you. For the first time, the two are on the same team.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="arj7oStGLkU" title="Inside the Mind of a Master Procrastinator | Tim Urban | TED" author="TED" />

## Common pitfalls

::: warning Ten resolutions at once
Every new habit competes for the same energy. Choose one, and make it laughably small.
:::

::: warning Living only for the future
Always postponing life is also unfair, to Present You. A good agreement has something in it for both.
:::

## Try this week

Do one thing tonight that Morning You will thank you for.

## Quiz

<Quiz :questions="[
  { q: 'What is present bias?', options: ['Loving presents', 'Giving far too much weight to right now', 'Never planning'], answer: 1, explain: 'We are patient about the distant future, and impatient as soon as it is today.' },
  { q: 'What usually beats willpower?', options: ['Making the good choice easy in advance', 'More pressure', 'Feeling ashamed'], answer: 0, explain: 'Decide early while you are calm, and design the moment of weakness.' },
  { q: 'You have missed one day of your new habit. What now?', options: ['Give up, the chain is broken', 'Do twice as much tomorrow, as punishment', 'Simply carry on tomorrow: never miss twice'], answer: 2, explain: 'One slip is noise. Forgive it, and go straight back to cooperating.' },
]" />

## Key takeaways

- You share a body with your future self. Cooperate.
- Decide early and make it easy later.
- Start tiny, tie it to a routine, never miss twice.
- Be honest and kind with yourself.
