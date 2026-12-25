# Look ahead, reason back

> After this lesson you can plan from the ending backwards, and stop making moves that only look good
> for five minutes.

## Why it matters

You tell your child, "If you don't stop, we are leaving the party!" They do not stop. Now you must
either leave a party you are enjoying, or teach them that your warnings are empty. You lost before the
second sentence, because you never pictured the next step.

## Start from the end

When people move one after another, do this:

1. Imagine the **last** decision. What will that person do when they get there?
2. Step back one move. Knowing that, what is best now?
3. Repeat until you reach today.

Game theorists call this **backward induction**. Your grandmother called it thinking before you speak.

### A small example

You lend a friend €500. Before you do, jump to the end. Six months from now, they are short of money and
embarrassed. What happens? Probably they avoid you. You lose the money *and* the friend.

Now step back. Better moves today: give a smaller amount as a **gift**, or agree on a tiny monthly
sum with a date. Both protect the friendship at the point where it would have broken.

## Three questions before any big move

- **And then what?** Ask it at least twice.
- **What will this make easy for them?** People tend to walk through the easiest door.
- **Can I still turn around?** Prefer moves you can undo, unless the point is to commit
  ([Module 05](/modules/05-signals/03-commitment)).

::: tip 🏮 East meets West
The Dao De Jing advises dealing with the difficult while it is still easy, and the great while it is
still small. The Stoic Seneca advised rehearsing troubles in advance so they lose their sting. One says
act early, the other says imagine early.
:::

## Do not look too far

Chess players look a few moves ahead, not fifty. Life is foggier than chess. Two or three steps is
plenty. Beyond that, choose the path that **keeps good options open** and leaves people glad to deal
with you again.

## ▶ Walkthrough

<SequencePlayer
  title="Lending money without losing a friend"
  :actors="[
    { id: 'you', label: 'You', icon: '🙂' },
    { id: 'leo', label: 'Leo', icon: '🧔' },
    { id: 'future', label: 'In six months', icon: '📅' },
  ]"
  :steps="[
    { from: 'leo', to: 'you', label: 'Could you lend me 500?', say: 'Your friend Leo asks to borrow five hundred euros. You want to say yes at once.' },
    { from: 'you', to: 'future', label: 'jump to the ending', kind: 'event', say: 'Before you answer, you picture the last step. It is six months from now and repayment is due.' },
    { from: 'future', to: 'leo', label: 'money still tight', kind: 'error', say: 'Leo is probably still short. He feels ashamed when he sees you.' },
    { from: 'leo', to: 'leo', label: 'easiest move: avoid you', kind: 'self', say: 'For someone who is ashamed, the easiest door is to stop calling. That is how loans end friendships.' },
    { from: 'you', to: 'you', label: 'step back to today', say: 'Now you reason back. Which move today makes that ending unlikely?' },
    { from: 'you', to: 'leo', label: '100 as a gift, 200 at 20 a month', say: 'You offer part as a gift, and a smaller loan with tiny payments that he can really make.' },
    { from: 'leo', to: 'you', label: 'I can do that. Thank you.', kind: 'res', say: 'Leo keeps his dignity. Every small payment repairs trust instead of testing it.' },
  ]"
/>

## Common pitfalls

::: warning Empty threats
Never announce a consequence that you would hate to carry out. Look ahead to the moment they call your
bluff.
:::

::: warning Overthinking small things
Choosing a restaurant does not need a decision tree. Save this for choices that are hard to reverse.
:::

## Try this week

Before one message you are nervous about, write the reply you are likely to get. Then rewrite your
message.

## Quiz

<Quiz :questions="[
  { q: 'Where does backward induction begin?', options: ['With your first move', 'With the strongest player', 'With the last decision'], answer: 2, explain: 'You predict the final choice first, then work back towards today.' },
  { q: 'What is wrong with “Stop, or we leave this minute!” if you do not want to leave?', options: ['It is too polite', 'If they call your bluff, you must punish yourself or lose credibility', 'Nothing, children always listen'], answer: 1, explain: 'Looking one step ahead shows that both of your next moves are bad.' },
  { q: 'How far ahead should you usually look in daily life?', options: ['Two or three steps, then keep good options open', 'As far as possible', 'Not at all, trust your gut'], answer: 0, explain: 'Real life gets foggy fast. A few steps plus flexibility beats a fifty-step plan.' },
]" />

## Key takeaways

- Picture the last step first, then work back to today.
- Ask "and then what?" twice.
- Prefer moves that you can undo and that keep doors open.
- Never threaten what you would not do.
