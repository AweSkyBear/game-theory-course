# Voting & deciding together

> After this lesson you can choose a fair way for a group to decide, and understand why every method has a weak spot.

## Why it matters

Nine friends choose a restaurant. Four want pizza, three want sushi, two want curry. Pizza "wins". But the other five all
dislike pizza, and would each have been happy with their second choice.

The majority did not get what it wanted. The *rule* did.

## No perfect method

In the 18th century, the Marquis de Condorcet noticed something strange. A group can prefer A to B, B to C, and *C to A*,
even though each person is perfectly consistent. In 1951, Kenneth Arrow proved something deeper: with three or more options,
no way of ranking them from ranked votes can meet a short list of reasonable demands all at once.

That does not mean that voting is pointless. It means: **choose the rule before you know the result, and choose it for the
occasion.**

| Method | How | Good for | Weak spot |
| --- | --- | --- | --- |
| **Most votes wins** | One vote each | Two options | Splits similar options |
| **Approval** | Tick everything you could live with | Groups of friends, dates | Little about how strongly you feel |
| **Ranking / run-off** | Drop the last, repeat | Elections with many candidates | More complicated |
| **Consensus** | Talk until nobody has a serious objection | Small groups, big matters | Slow; quiet people feel pressure |
| **One decides, after listening** | A clear name | Emergencies, expert questions | Depends on that person |

For everyday groups, **approval voting** is wonderfully simple: "Raise your hand for every place that you'd be fine with."

## Before the vote

- **Collect ideas silently first**, on paper. Otherwise everyone follows whoever spoke first.
- **Ask the quiet ones** by name, and kindly.
- **Protect the minority.** A majority can decide on pizza. It should not decide that one person has no rights.

::: tip 🏮 East meets West
Western democracy gave us one person, one vote, and rights that no majority may remove. Many Asian and African communities
practise long talks until everyone can live with the result, such as *musyawarah* in Indonesia. Voting is quick and clear, but
leaves losers. Consensus binds people together, but can hide dissent. Use the first when you must decide, the second when you
must go on living together.
:::

## Voting in big elections

"My one vote changes nothing." As a cold calculation, that is nearly true. It is also what makes it a public good: if everyone
thinks so, the few decide. Voting is less like buying something and more like keeping a promise to each other.

## ▶ Walkthrough

<SequencePlayer
  title="Nine friends and one restaurant"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'gr', label: 'Nine friends', icon: '👥' },
  ]"
  :steps="[
    { from: 'you', to: 'gr', label: 'One vote each!', say: 'Nine friends are hungry. You suggest a quick vote, one vote each.' },
    { from: 'gr', to: 'you', label: 'pizza 4, sushi 3, curry 2', kind: 'res', say: 'Pizza gets four votes, sushi three and curry two. Pizza has won.' },
    { from: 'gr', to: 'you', label: 'five groans', kind: 'error', say: 'Five people groan. More than half did not want pizza at all.' },
    { label: 'Same people, different rule', kind: 'note', say: 'The people have not changed. So let us change the rule.' },
    { from: 'you', to: 'gr', label: 'Raise a hand for all that are fine', say: 'You ask again. Raise your hand for every place that you would be fine with.' },
    { from: 'gr', to: 'you', label: 'pizza 4, sushi 5, curry 8', kind: 'res', say: 'Now pizza gets four, sushi five and curry eight. Almost everyone likes curry well enough.' },
    { from: 'you', to: 'gr', label: 'Curry it is. Lea, okay for you?', say: 'Curry it is. And you ask the one person who did not raise her hand.' },
    { from: 'gr', to: 'you', label: 'They have noodles. Fine!', kind: 'res', say: 'They have noodles as well, so she is happy. A good rule, and a kind question.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="qf7ws2DF-zk" title="Why Democracy Is Mathematically Impossible" author="Veritasium" />

The title is a provocation. The video explains Arrow's theorem and which methods do better.

## Common pitfalls

::: warning Changing the rule after the result
"Best of three!" destroys trust in every later vote. Agree on the rule first, even if you lose.
:::

::: warning Fake consensus
"So we all agree?" said quickly, while looking at your papers, is not a question. Count to ten.
:::

## Try this week

Use approval voting for the next group decision.

## Quiz

<Quiz :questions="[
  { q: 'Five of nine people dislike the winning option. How can that happen?', options: ['Somebody cheated', 'The other votes were split between similar options', 'It cannot happen'], answer: 1, explain: 'With one vote each, similar options take votes from one another.' },
  { q: 'When should a group choose its voting rule?', options: ['After seeing the first result', 'Never, it does not matter', 'Before anyone knows the result'], answer: 2, explain: 'The rule can decide the winner, so choosing it later is choosing the winner.' },
  { q: 'What is approval voting?', options: ['You tick every option that you could live with', 'The boss approves the result', 'You rank all of the options'], answer: 0, explain: 'It is simple, and it finds options that most people accept.' },
]" />

## Key takeaways

- The rule shapes the result, so agree on it first.
- No voting method is perfect; choose one for the occasion.
- For friends: raise your hand for everything that is fine.
- Majorities decide, and rights protect.
