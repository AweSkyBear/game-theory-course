# Norms, fines & incentives

> After this lesson you can tell when money and penalties help, and when they quietly destroy what made people good.

## Why it matters

Day-care centres in Haifa had a problem: some parents picked up their children late. Researchers tried a small fine. What
happened?

**More** parents came late.

Before, being late meant *I'm letting the teacher down*. Now it meant *I'm buying twenty minutes, and it's cheap*. When the
fine was removed, the lateness stayed. The guilty conscience had gone, and it did not come back.

## Two operating systems

| Social norm | Market price |
| --- | --- |
| "We don't do that here" | "That costs €10" |
| Pays in respect and belonging | Pays in money |
| Slow to build, easy to break | Quick to set up |
| Friends, neighbours, volunteers | Shops, contracts, strangers |

Both are useful. Trouble starts when you mix them. Offer your friend €15 for helping you move house, and you may insult them.
Bring pizza, and it is a party.

## Designing good incentives

1. **First ask why** people do it today. Do not pay for what they already give gladly.
2. **Ask how one could cheat.** Pay for the number of bugs fixed, and someone will write more bugs. *You get what you
   reward, not what you hope for.*
3. **Prefer information to punishment.** "Nine out of ten of your neighbours pay on time" often works well, provided it is
   true.
4. **Make the right thing the easy thing.** A bin at the right place beats a fine for littering.
5. If you must fine, make it **clearly a fine**: serious enough to say "this is wrong", not "this is for sale".

::: tip 🏮 East meets West
Ancient China had this very debate. The Legalists trusted strict laws and penalties. The Confucians trusted example, ritual
and shame. In the end, the empire used both. Modern Western states also combine laws with civic education and trust. A society
with rules only is cold. One with virtue only is easily cheated.
:::

## You are a norm

Norms are made of what people *see*. The first person who picks up litter, says "that joke wasn't okay", or thanks the bus
driver changes what looks normal. It takes a little courage, and far less than it seems.

## ▶ Walkthrough

<SequencePlayer
  title="When a fine becomes a price"
  :actors="[
    { id: 'par', label: 'Parents', icon: '👪' },
    { id: 'day', label: 'Day care', icon: '🏫' },
  ]"
  :steps="[
    { from: 'par', to: 'day', label: 'sometimes late, very sorry', say: 'At first a few parents are late now and then. They come running, and they feel bad about it.' },
    { from: 'day', to: 'par', label: 'new: small fine for lateness', kind: 'event', say: 'The day care introduces a small fine. It seems logical.' },
    { from: 'par', to: 'par', label: 'so I can just pay for it?', kind: 'self', say: 'In the parents’ heads, something changes. It used to be a matter of conscience. Now it is a service with a price.' },
    { from: 'par', to: 'day', label: 'more parents come late', kind: 'error', say: 'More parents arrive late than before. They pay, and they no longer apologise.' },
    { from: 'day', to: 'par', label: 'fine removed again', kind: 'event', say: 'The day care takes the fine away and hopes that things will go back to how they were.' },
    { from: 'par', to: 'day', label: 'still late', kind: 'error', say: 'They do not. The price has gone, and so has the guilty conscience.' },
    { label: 'What might have worked?', kind: 'note', say: 'Perhaps a face and a name. Miss Dana stays until you arrive, and her own son is waiting for her.' },
  ]"
/>

## Common pitfalls

::: warning Believing that "incentives" means money
Thanks, trust, a title, more freedom and being asked for advice are incentives too, and often the stronger ones.
:::

::: warning Complaining about what everyone does wrong
"So many people here skip the ticket!" tells listeners that skipping is normal. Show how many do it right.
:::

## Try this week

Do one good thing visibly. Not to show off, but to make it a little more normal.

## Quiz

<Quiz :questions="[
  { q: 'Why did more parents come late after the fine?', options: ['The fine turned a moral duty into a cheap service', 'They did not understand the fine', 'The centres closed earlier'], answer: 0, explain: 'A small price replaced a strong conscience.' },
  { q: 'You pay a team for each bug that it fixes. What could go wrong?', options: ['Nothing', 'They work too fast', 'Someone creates bugs in order to fix them'], answer: 2, explain: 'You get what you reward. Always ask how the reward could be gamed.' },
  { q: 'Which message is most likely to help with late payments?', options: ['“Too many people pay late!”', '“Most of your neighbours have already paid.”', '“Pay, or else!”'], answer: 1, explain: 'It shows the good behaviour as normal. It must be true, of course.' },
]" />

## Key takeaways

- A fine can become a price, and push out conscience.
- Do not mix friendship and payment carelessly.
- Ask how a reward could be gamed.
- What you do visibly becomes a little more normal.
