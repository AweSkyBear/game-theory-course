# Scams & rigged games

> After this lesson you can recognise a rigged game within a minute, and you have a family rule that stops most scams.

## Why it matters

Your phone buzzes. "Mum, I've lost my phone, this is my new number. I need to pay a bill today, can you help? Please don't call, the microphone is
broken."

It isn't your child. But for thirty seconds your heart is faster than your head, and those thirty seconds are the entire business model.

**Smart people fall for this every day.** Scams do not look for stupidity. They look for a tired moment, a worry or a hope.

## A game with one real player

In an honest deal, both sides can gain and both can walk away. A scam only *looks* like that. The other side has written your lines in advance and is
counting on your best qualities: helpfulness, politeness, love, respect for authority.

So don't try to play it well. **Recognise it, and leave the table.**

## Five warning lights

| Light | What it sounds like | What it is for |
| --- | --- | --- |
| **Hurry** | "Within the hour, or your account is blocked" | To stop you from thinking |
| **Secrecy** | "Don't tell anyone, not even the bank" | To keep away the person who would notice |
| **Strong feeling** | Fear, love, luck, shame | To let the heart decide |
| **Strange payment** | Gift cards, crypto, transfer to a "safe account" | To make it impossible to get back |
| **They contacted you** | A call, a message, a pop-up | To choose the moment for you |

One light: slow down. **Two lights: stop.** Hurry plus secrecy is almost never honest.

## The one move that beats most scams

**Hang up, and call back on a number that *you* already have.** Not the one in the message. The one on the back of your card, or in your own contacts.

A real bank will thank you. A real daughter will laugh. Only a scammer loses anything. That makes it a perfect
[honest signal](/modules/05-signals/01-honest-signals): easy for the genuine, impossible for the fake.

Three more habits:

- **Never share** passwords, PINs or one-time codes. No bank and no police officer needs them from you.
- **A family code word.** Voices and faces can be imitated by computers. A word that you agreed on at the kitchen table can't.
- **The two-person rule.** Before any unusual payment, tell one other person. Saying it aloud often breaks the spell.

## Too good to be true

"Guaranteed 10% a month." Look ahead and reason back: if someone really had this, why would they need *your* money, and why would they phone strangers?

In a pyramid or Ponzi scheme, early members are paid with the money of later ones. The first payouts are real, and that is the bait. People recommend it
in good faith to those they love, and it must collapse, because sooner or later there are no new members. **A payout is not proof.** High return,
no risk and a hurry never belong together.

::: warning Not financial advice
This lesson is about recognising traps. For real decisions, ask an independent, qualified adviser and check whether the provider is authorised by the
regulator in your country.
:::

::: tip 🏮 East meets West
Buddhist teachers name craving, aversion and confusion as the roots of our troubles, and a scam pulls on exactly these: greed, fear and hurry. Western law gives us the
second half: report it. Your report protects the next person. Calm inside, and action outside.
:::

## If it has already happened

1. **Call your bank at once.** The first hours matter most.
2. **Change** the passwords concerned, and keep all messages.
3. **Report it** to the police or your national fraud service.
4. **Tell someone.** Shame is the scammer's last helper.
5. **Beware of the second wave**: "We can recover your money for a fee" is usually the same game again.

And if it happens to someone you love, don't say, "How could you?" Say, "I'm glad you told me."

## ▶ Walkthrough

<SequencePlayer
  title="The message from a new number"
  :actors="[
    { id: 'fake', label: 'Unknown number', icon: '🎭' },
    { id: 'mum', label: 'Mum', icon: '👩‍🦳' },
    { id: 'nora', label: 'Real Nora', icon: '👧' },
  ]"
  :steps="[
    { from: 'fake', to: 'mum', label: 'Mum, this is my new number', say: 'A message arrives. Mum, my phone is broken, this is my new number.' },
    { from: 'fake', to: 'mum', label: 'I must pay 1,900 today. Please!', kind: 'error', say: 'Then comes a bill that has to be paid today. That is the first warning light, hurry.' },
    { from: 'mum', to: 'mum', label: 'my child needs help!', kind: 'self', say: 'Her heart is racing. She has already opened her banking app. That is not stupid, that is love.' },
    { from: 'fake', to: 'mum', label: 'Do not call. Do not tell Dad', kind: 'error', say: 'Do not call, and do not tell Dad. That is the second light, secrecy. Two lights mean stop.' },
    { from: 'mum', to: 'nora', label: 'calls the old, saved number', say: 'She puts the message aside, and calls the number that she has had for years.' },
    { from: 'nora', to: 'mum', label: 'Hi Mum! No, my phone is fine', kind: 'res', say: 'Nora answers at once. Her phone is fine, and she needs no money.' },
    { from: 'mum', to: 'fake', label: 'blocks and reports the number', kind: 'event', say: 'Mum does not argue with the stranger. She keeps a screenshot, reports the number and blocks it.' },
    { from: 'nora', to: 'mum', label: 'Shall we agree on a code word?', kind: 'res', say: 'That evening, the family agrees on a code word. It costs nothing, and next time it takes ten seconds.' },
  ]"
/>

## Common pitfalls

::: warning "It could never happen to me"
Feeling safe makes you careless. Better: "On the wrong day it could happen to me, so I have a rule."
:::

::: warning Playing along for fun
Scammers are often professionals, and sometimes victims of force themselves. Don't argue, don't tease, don't give them any details. Hang up.
:::

## Try this week

Agree on a code word with your family, and show one older and one younger person the five warning lights.

## Quiz

<Quiz :questions="[
  { q: 'Your bank calls: there is fraud on your account, and you must move your money to a “safe account” now. What do you do?', options: ['Follow the instructions quickly', 'Hang up and call the number on the back of your card', 'Ask the caller to prove who they are'], answer: 1, explain: 'A caller can fake a number and know a lot about you. A call that you start yourself, to a number that you trust, cannot be faked in the same way.' },
  { q: 'A friend has received real payouts from an investment that “guarantees” 10% a month. What does this prove?', options: ['That it works', 'That your friend is lying', 'Very little: early payouts are how such schemes attract people'], answer: 2, explain: 'Your friend may be completely sincere. In a Ponzi scheme the first payouts are paid with the money of later members.' },
  { q: 'Your father tells you that he has been scammed. What helps most?', options: ['“I am glad you told me. Let us call the bank now.”', '“How could you be so naive?”', 'Wait and see whether the money comes back'], answer: 0, explain: 'Speed matters, and so does his dignity. Shame keeps people silent, and silence helps scammers.' },
]" />

## Key takeaways

- A scam is a rigged game. Don't play it better, leave it.
- Hurry, secrecy, strong feeling, strange payment, they called you: two lights mean stop.
- Call back on a number you already have.
- Agree on a code word, and never shame a victim.
