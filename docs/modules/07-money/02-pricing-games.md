# Pricing games & sales tactics

> After this lesson you can recognise the common moves that sellers make, and answer each with a calm
> counter-move.

## Why it matters

Cinema popcorn: small €4, medium €7, large €7.50. You take the large. "Practically free!" You wanted a small.

The medium was never meant to be sold. It was put there for *you*.

## Whoever sets the table shapes the game

A shop is a game that someone else designed. That is not evil. But you should know that the designer moved
first.

| Tactic | How it works | Your counter-move |
| --- | --- | --- |
| **Decoy** | A poor middle option makes the big one look clever | Ask, "What did I want before I saw the list?" |
| **Anchor** | "Was €199, now €99" | Cover up the first number. Is it worth €99 to me? |
| **Scarcity** | "Only 2 left!" | Would I want it if there were 200? |
| **Free trial** | You forget to cancel | Set a reminder the minute you sign up |
| **Free gift** | A small gift creates a wish to give back | Say thanks, and decide separately |
| **Foot in the door** | A small yes leads to a bigger yes | Judge each step as if it were the first |

**One rule beats them all: put a night between wanting and buying.**

## Price wars and loyalty

Why do two petrol stations on one corner have the same price? Each watches the other. If one lowers its price,
the other follows within the hour, and neither wins customers for long. It is a repeated game played with
numbers on a pole.

"We match any price!" sounds aggressive. It can also be a message to rivals: *do not bother to undercut us*. When
you hear a promise, ask who it is really speaking to.

For you as a customer: loyalty is lovely between people. A company often gives its best price to *new* customers.
So once a year, call and ask politely: "What can you offer me so that I stay?" You have a plan B, and they know it.

::: tip 🏮 East meets West
Buddhist teaching looks at craving itself: wanting more does not end by getting more. The Western consumer tradition
gives you rights, comparisons and the power to say no. The first makes you need less. The second makes sure that
what you do buy is fair.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The gym membership"
  :actors="[
    { id: 'gym', label: 'Gym', icon: '🏋️' },
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'tom', label: 'Tomorrow', icon: '🌅' },
  ]"
  :steps="[
    { from: 'gym', to: 'you', label: 'Free smoothie! Sit down!', say: 'You only wanted to look around. You are given a free drink. Now you feel that you owe them ten minutes.' },
    { from: 'gym', to: 'you', label: 'Normally 89. For you: 49', say: 'An anchor. Forty-nine feels cheap only because eighty-nine was mentioned first.' },
    { from: 'gym', to: 'you', label: 'Only today!', kind: 'error', say: 'Scarcity. The purpose of today only is to keep you from sleeping on it.' },
    { from: 'you', to: 'you', label: 'what did I want at the start?', kind: 'self', say: 'You remember what you came for. A place to swim, twice a week.' },
    { from: 'you', to: 'gym', label: 'Thanks! I decide tomorrow', say: 'You thank them for the drink, and use your one universal rule. You put a night in between.' },
    { from: 'you', to: 'tom', label: 'public pool: 4 per visit', kind: 'event', say: 'At home you compare. The public pool costs four euros a visit, about thirty-five a month, with no contract.' },
    { from: 'tom', to: 'you', label: 'calm, and 14 a month richer', kind: 'res', say: 'In the morning the decision is easy. And if the gym had been better, the offer would very likely still be there.' },
  ]"
/>

## Common pitfalls

::: warning Fighting with the salesperson
They are playing the game that they are paid to play. You can be warm and still say no. "No, thank you" is a full
sentence.
:::

::: warning Saving €10 at the cost of two hours
Your attention is money too. Bargain-hunting for small things can be its own trap.
:::

## Try this week

Look through one month of bank statements for subscriptions. Cancel one that you would not sign up for today.

## Quiz

<Quiz :questions="[
  { q: 'Small 4, medium 7, large 7.50. What is the medium for?', options: ['To give customers more choice', 'To make the large look like a bargain', 'It is a mistake'], answer: 1, explain: 'It is a decoy. Ask what you wanted before you saw the list.' },
  { q: 'What is the most general defence against sales tactics?', options: ['Put a night between wanting and buying', 'Never buy anything', 'Argue with the seller'], answer: 0, explain: 'Most tactics rely on speed. Time takes away their power.' },
  { q: 'Your phone company gives new customers a better price. What is a sensible move?', options: ['Be angry in silence', 'Stay loyal and hope that they notice', 'Compare, then call and ask politely what they can offer you'], answer: 2, explain: 'You have an alternative. A friendly question lets them respond to it.' },
]" />

## Key takeaways

- Shops are games designed by someone else. Know who moved first.
- Decoys, anchors, scarcity: name it, and it loses power.
- Sleep on it.
- Be friendly, compare once a year, and ask.
