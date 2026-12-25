# SPEC — Game Theory for Life

> Master specification. Every part of the course has its own `SPEC.md`. When they conflict, **this file wins**.

## 1. Goal

Help an ordinary adult see everyday situations as games, choose better moves at work, with money, in love and in the community,
and **remain a good person while doing it**.

## 2. Audience & assumptions

| They already have | They probably lack |
| --- | --- |
| A life full of negotiations, families, colleagues | A simple way to see the structure behind conflicts |
| Good intentions | Tools that are both effective and kind |
| Basic arithmetic | Any interest in equations |

Every idea starts **from a situation they recognise**, not from a definition.

## 3. Values (non-negotiable)

1. People are never merely pieces. No manipulation, deception or "how to beat people" content.
2. The **daylight test**: every recommended move must still work if the other person knows about it.
3. Kind, not naive: limits and self-protection are taught as well.
4. Situations of violence, abuse or addiction are referred to people and services, never "strategised".
5. **Balance of East and West**: each core lesson carries an *East meets West* box. Both traditions are shown with strengths
   **and** shadows. "East" and "West" are libraries of ideas, never predictions about a person.
6. No personalised financial, legal or medical advice.
7. Honesty about evidence: hedge findings, admit when cheating pays, and test lab claims in code.

## 4. Learning format (per lesson)

1. **Why it matters**: a recognisable scene.
2. **Concepts**: short sections, small tables, optional `<PayoffMatrix>`.
3. **🏮 East meets West** box.
4. **▶ Walkthrough**: `<SequencePlayer>`, the course's built-in video.
5. **🎬 Watch** (optional): verified `<VideoEmbed>`.
6. **Common pitfalls**, including moral ones.
7. **Try this week**: one small real-life action.
8. **Quiz** (3–4 questions) and **Key takeaways**.

Each module ends with a **playable lab** on the page. No installation.

## 5. Curriculum

The order is deliberate: **see → trust → coordinate → negotiate → read signals → work → money → love → community → self →
wisdom → your own life.** 01–05 are tools, 06–10 apply them, 11 deepens, 12 integrates. See
[`course.ts`](docs/.vitepress/course.ts). Estimated effort: about 10 hours.

## 6. Tech choices

| Concern | Choice | Reason |
| --- | --- | --- |
| Site | VitePress 1.6 | Same platform as the sister course *Backend Patterns* |
| Labs | Vue components on the page | The audience does not write code |
| Game logic | `theme/games/engine.ts`, pure TypeScript | Testable without a browser |
| Tests | `node:test` (Node 24 type stripping) | No extra dependencies |
| Storage | `localStorage` | No accounts, no tracking |

## 7. Definition of done

- `npm test`, `npm run verify:lessons`, `npm run verify:videos` and `npm run docs:build` all pass.
- Every number stated in a lab text matches the code of that lab.
- Every module has `SPEC.md`, `index.md`, its lessons and (01–11) `lab.md`.

## Spec index

[Site & authoring](docs/SPEC.md) · [00](docs/start/SPEC.md) · [01](docs/modules/01-thinking/SPEC.md) ·
[02](docs/modules/02-cooperation/SPEC.md) · [03](docs/modules/03-coordination/SPEC.md) ·
[04](docs/modules/04-negotiation/SPEC.md) · [05](docs/modules/05-signals/SPEC.md) · [06](docs/modules/06-career/SPEC.md) ·
[07](docs/modules/07-money/SPEC.md) · [08](docs/modules/08-relationships/SPEC.md) · [09](docs/modules/09-community/SPEC.md) ·
[10](docs/modules/10-self/SPEC.md) · [11](docs/modules/11-east-west/SPEC.md) · [12](docs/modules/12-capstone/SPEC.md) ·
[Reference](docs/reference/SPEC.md)
