# Design a better move

> After this step you have one small, fair and specific move, and a plan for whatever comes back.

## Change the game, not the person

You cannot change what others are like. You *can* often change what they are playing. Here is your toolbox:

| Tool | Question | Module |
| --- | --- | --- |
| **Tell** | Do they know what I need? | [01](/modules/01-thinking/01-players-moves-payoffs) |
| **Repeat** | Can we do it in small steps rather than all at once? | [02](/modules/02-cooperation/02-repeated-games) |
| **Go first** | What small sign of good will can I give? | [03](/modules/03-coordination/02-stag-hunt) |
| **Golden bridge** | How can they change without losing face? | [03](/modules/03-coordination/03-chicken) |
| **Trade** | What is cheap for me and valuable to them? | [04](/modules/04-negotiation/03-grow-the-pie) |
| **Commit** | How can I make my promise believable? | [05](/modules/05-signals/03-commitment) |
| **Make visible** | Can everyone see who does what? | [06](/modules/06-career/02-free-riders) |
| **Shared rule** | What would we all agree to beforehand? | [09](/modules/09-community/01-commons) |
| **Exit** | Would I enter this game today? | [10](/modules/10-self/03-choosing-your-games) |

## Maya's design

- **What keeps them stuck:** she hints, he does not notice, she gets angrier.
- **The change:** tell him, and offer a trade.
- **The move:** "Ruben, do you have five minutes? I should have told you earlier: I lose focus during calls. Could you take calls in the small meeting room
  before noon? I'll happily pick up your phone when you're away from your desk."
- **If it goes well:** thank him, and check again after two weeks.
- **If it goes badly:** stay calm, ask what would work for him, and if needed suggest that they talk to the boss *together*.
- **Compass check:** would it be fine if he knew exactly why she does it? Yes. She is telling him.

Notice what is inside: owning her part (*"I should have told you earlier"*), a specific request, something for him, and a golden bridge.

## ▶ Walkthrough

<SequencePlayer
  title="Testing the move before making it"
  :actors="[
    { id: 'maya', label: 'Maya', icon: '👩‍💻' },
    { id: 'plan', label: 'Her plan', icon: '📝' },
    { id: 'rub', label: 'Ruben, imagined', icon: '💭' },
  ]"
  :steps="[
    { from: 'maya', to: 'plan', label: 'Draft 1: Your calls are awful', kind: 'error', say: 'The first draft is honest, and full of a year of anger.' },
    { from: 'plan', to: 'rub', label: 'how would he answer?', say: 'She looks ahead one step. How would he answer that?' },
    { from: 'rub', to: 'maya', label: 'And your smelly lunch?', kind: 'error', say: 'With a counter-attack, probably. Then they would be on the narrow bridge.' },
    { from: 'maya', to: 'plan', label: 'Draft 2: I should have told you', say: 'In the second draft, she begins with her own part.' },
    { from: 'maya', to: 'plan', label: 'one clear request + an offer', say: 'She adds a single clear request, and something that helps him.' },
    { from: 'plan', to: 'rub', label: 'how would he answer now?', say: 'She tests it again.' },
    { from: 'rub', to: 'maya', label: 'Oh! Why did you not say so?', kind: 'res', say: 'This version makes a friendly answer the easy answer. That is good design.' },
    { label: 'Compass check: passed', kind: 'note', say: 'There is no trick in it. She could show him the whole plan, and it would still work.' },
  ]"
/>

## Your turn

<StrategyPlanner part="design" />

## Make it smaller

If your move frightens you, it is probably too big. Halve it. *"Can we talk about it on Thursday?"* is a complete and very good first move.

## Quiz

<Quiz :questions="[
  { q: 'What makes Maya’s second draft strong?', options: ['It shows how angry she is', 'It is long and detailed', 'It owns her part, asks for one thing and offers something'], answer: 2, explain: 'It makes a friendly reply the easiest reply.' },
  { q: 'Your plan only works if the other person never finds out your reason. What does that tell you?', options: ['It fails the compass check, so redesign it', 'It is a clever plan', 'You need a backup'], answer: 0, explain: 'Plans that pass the daylight test are also more robust: there is nothing to discover.' },
]" />

## Key takeaways

- Change the game, not the person.
- Own your part, make one request, offer something.
- Imagine the reply before you send the message.
- It should survive daylight.

Next: [Act, review, repeat](/modules/12-capstone/03-act).
