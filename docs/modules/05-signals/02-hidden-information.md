# When they know more than you

> After this lesson you can buy, hire and sign with open eyes, and act fairly when you are the one who
> knows more.

## Why it matters

You buy a used laptop. It is beautiful for nine days. On the tenth you learn why it was so cheap. The seller
knew. You did not.

## The market for lemons

In 1970, the economist George Akerlof asked what happens when sellers know the quality and buyers do not
(an American "lemon" is a bad car):

1. Buyers cannot tell good from bad, so they offer an *average* price.
2. Owners of good cars find that too low, and leave.
3. Now the average is worse, so buyers offer less.
4. More good cars leave, until mostly lemons remain.

Nobody planned it. Hidden information alone can **poison a whole market**, and that hurts honest sellers
as much as buyers. So honest people have a strong interest in making trust checkable.

## Two kinds of hidden

| Kind | Question | Example |
| --- | --- | --- |
| **Hidden facts** (before) | What are they not telling me? | The laptop's battery |
| **Hidden actions** (after) | What will they do when I'm not looking? | The builder's work inside the wall |

## Your toolkit

- **Check**: an independent inspection, a trial period, references that you actually call.
- **Ask the direct question**: "Is there anything about this that you'd want to know if you were buying?"
  Leaving something out is easy. Lying to your face is much harder.
- **Let them carry some risk**: warranty, deposit, payment in stages.
- **Read the silence**: if someone will not answer a normal question, treat that as an answer.
- **Sleep on it**: "The offer ends today" is a tool to stop you from checking.

::: tip 🏮 East meets West
Western law developed consumer protection and the right to information. Older Eastern merchant ethics made
honesty part of the family name, so that one lie would shame generations. Ask for the paperwork, *and* look
for people who have a name to lose.
:::

## When you are the one who knows

One day you will be the seller, the expert, the parent or the boss. Then the daylight test applies to you:
**would they feel cheated if they learned later what you know now?** If so, tell them now. It costs a little
today and buys a reputation.

## ▶ Walkthrough

<SequencePlayer
  title="Buying a used laptop wisely"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'sel', label: 'Seller', icon: '🧑‍💻' },
    { id: 'shop', label: 'Repair shop', icon: '🔧' },
  ]"
  :steps="[
    { from: 'sel', to: 'you', label: 'Like new! 400. Today only.', say: 'The seller asks for four hundred, today only. Time pressure is there to stop you from checking.' },
    { from: 'you', to: 'sel', label: 'What would you want to know?', say: 'You ask the direct question. If you were buying this, what would you want to know?' },
    { from: 'sel', to: 'you', label: 'Hm. The battery is a bit tired.', kind: 'res', say: 'Most people do not like to lie to your face. He admits that the battery is weak.' },
    { from: 'you', to: 'sel', label: 'May a shop look at it? I pay.', say: 'You offer to pay for a check. An honest seller has little reason to refuse.' },
    { from: 'you', to: 'shop', label: 'quick inspection', say: 'The shop takes fifteen minutes.' },
    { from: 'shop', to: 'you', label: 'fine, but new battery: 70', kind: 'res', say: 'Everything is fine apart from the battery. Now you both know the same.' },
    { from: 'you', to: 'sel', label: '330, I replace the battery', say: 'You offer four hundred minus the battery. It is easy to explain, so it is easy to accept.' },
    { from: 'sel', to: 'you', label: 'Fair enough', kind: 'res', say: 'A fair deal for both. A fifteen-minute check turned a gamble into a purchase.' },
  ]"
/>

## Common pitfalls

::: warning Treating everybody as a cheat
Most people are decent. Check where the stakes are high and the information is lopsided, and let the small
stuff go.
:::

::: warning Being too embarrassed to ask
A good professional welcomes questions. Anyone who makes you feel stupid for asking has told you something
useful.
:::

## Try this week

Before your next purchase over €100, ask: "Is there anything you'd want to know if you were me?"

## Quiz

<Quiz :questions="[
  { q: 'Why do good cars disappear from a “lemon market”?', options: ['Buyers only offer an average price, so owners of good cars leave', 'Good cars break faster', 'Buyers prefer bad cars'], answer: 0, explain: 'Hidden information pulls the price down, and quality leaves first.' },
  { q: '“This price is only valid today!” What is the best reaction?', options: ['Buy at once', 'Ask yourself why you should not have time to check', 'Get angry'], answer: 1, explain: 'Pressure works by blocking the check. A good offer usually survives one night.' },
  { q: 'You sell your bike and know that the gears slip. What fits the moral compass?', options: ['Say nothing unless asked', 'Mention it only after payment', 'Tell the buyer and price it in'], answer: 2, explain: 'They would feel cheated if they learned later. Saying so now is fair, and builds your name.' },
]" />

## Key takeaways

- Hidden information can spoil deals that would be good for both.
- Check, ask directly, and share the risk.
- Pressure and silence are information.
- When you know more, say what they would want to know.
