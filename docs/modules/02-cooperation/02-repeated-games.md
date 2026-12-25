# Repeated games & tit for tat

> After this lesson you know the four-part recipe that has done remarkably well in trust games, and how
> to use it without becoming a scorekeeper.

## Why it matters

You would never see the taxi driver at a foreign airport again. You will see your baker tomorrow. Which
one is more likely to overcharge you?

When people meet again, today's behaviour has a price tomorrow. Game theorists call this **the shadow of
the future**. It is the quiet reason most of life works.

## Axelrod's tournament

Around 1980, the political scientist Robert Axelrod invited experts to send in computer programs that
would play a repeated prisoner's dilemma against each other. Some entries were long and cunning.

The winner was one of the shortest, sent in by Anatol Rapoport. It was called **Tit for Tat**:

1. Start by cooperating.
2. Then do whatever the other did last time.

He ran a second, larger tournament. Everyone knew the first result and tried to beat it. Tit for Tat won
again.

## The recipe

Axelrod looked for what the successful programs had in common. Translated into human:

| Quality | Meaning | In real life |
| --- | --- | --- |
| **Kind** | Never be the first to cheat | Open with trust |
| **Firm** | Respond when cheated | "That didn't work for me" |
| **Forgiving** | Go back to cooperating quickly | No lifelong punishments |
| **Clear** | Be easy to understand | People know where they stand with you |

Notice what is missing: being clever. Notice too that Tit for Tat never *beats* its partner in a single
match. It does well by bringing out good behaviour in many partners.

::: tip 🏮 East meets West
Someone asked Confucius whether one should repay injury with kindness. He asked in return: then with
what would you repay kindness? His advice was to repay injury with *uprightness*, and kindness with
kindness. That is neither revenge nor doormat. It is remarkably close to "kind, firm, clear".
:::

## When it works

- You are likely to **meet again**, and neither knows which time is the last.
- You can **see** what the other did.
- The next meeting **matters** enough.

If one is missing, add it. Split a big project into stages. Share results openly. Say, "I'd love to keep
working together."

## ▶ Walkthrough

<SequencePlayer
  title="Kind, firm, forgiving, clear"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'max', label: 'Max', icon: '🧑‍🔧' },
  ]"
  :steps="[
    { from: 'you', to: 'max', label: 'cover his Friday shift', say: 'Max asks you to cover his Friday shift. You barely know him, and you say yes. That is being kind first.' },
    { from: 'max', to: 'you', label: 'covers your Tuesday', kind: 'res', say: 'The next week he covers yours. Cooperation has started.' },
    { from: 'max', to: 'you', label: 'last-minute: cannot do Saturday', kind: 'error', say: 'Then he lets you down on a Saturday that he had promised, with no explanation.' },
    { from: 'you', to: 'max', label: 'That left me stuck. Not this week.', say: 'Firm and clear. You say what happened, and you decline the next favour. No insults, no gossip.' },
    { from: 'max', to: 'you', label: 'You are right. I will take Sunday.', kind: 'res', say: 'He understands exactly what went wrong and offers to make up for it.' },
    { from: 'you', to: 'max', label: 'Thanks. We are good.', say: 'Forgiving. You go straight back to cooperating, and you do not bring up Saturday again.' },
    { label: 'Two years of easy shift swaps', kind: 'note', say: 'One small, clear response protected a long and useful friendship.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="mScpHTIi-kM" title="Once you understand game theory, you understand the world." author="Veritasium" />

## Common pitfalls

::: warning Keeping an exact ledger with people you love
Tit for tat is for colleagues, neighbours and business. In close relationships, counting favours one by
one feels cold and does harm. There, look at the whole year, not at the last move
([Module 08](/modules/08-relationships/)).
:::

::: warning Reading Axelrod as a law of nature
Tit for Tat did well in *those* tournaments. No strategy is best against every possible crowd, as you
will see in the lab. The four qualities are good habits, not guarantees.
:::

## Try this week

Do one small, unasked favour for someone you will keep meeting. That is "kind first" in practice.

## Quiz

<Quiz :questions="[
  { q: 'What does Tit for Tat do on its very first move?', options: ['It waits', 'It cheats, to be safe', 'It cooperates'], answer: 2, explain: 'It opens with trust, then mirrors what it receives.' },
  { q: 'What is “the shadow of the future”?', options: ['Fear of ageing', 'The effect that future meetings have on how we behave today', 'A prediction of who will win'], answer: 1, explain: 'If we will meet again, cheating today costs me tomorrow.' },
  { q: 'You hire a new builder for a big renovation. How can you add a shadow of the future?', options: ['Pay in stages as each part is finished', 'Pay everything up front to show trust', 'Threaten to sue on day one'], answer: 0, explain: 'Stages turn one big risky game into many small ones in which good work is rewarded.' },
  { q: 'Which quality was <strong>not</strong> part of the recipe?', options: ['Clarity', 'Forgiveness', 'Cunning'], answer: 2, explain: 'Complicated trickery did poorly. People cooperate with those they understand.' },
]" />

## Key takeaways

- Meeting again is what makes trust sensible.
- Be kind first, firm when needed, quick to forgive, and easy to read.
- Split big risks into small repeated steps.
- Use the recipe for fairness, not for scorekeeping at home.
