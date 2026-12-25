# SPEC — Course site, platform & authoring guide

Parent spec: [../SPEC.md](../SPEC.md).

## 1. Platform

- VitePress 1.6, `cleanUrls`, local search. `SPEC.md` and `README.md` files are not published.
- `docs/.vitepress/course.ts` drives the sidebar, lesson header, "up next" and progress. Adding a lesson = add it there and create
  the `.md` file.
- `DOCS_BASE` sets the base path. `COURSE_REPO` (optional) shows a GitHub link in the header.
- All components in `theme/components/**` are registered globally under their file name.

| Component | Purpose |
| --- | --- |
| `<SequencePlayer title :actors :steps />` | Animated, narrated walkthrough |
| `<PayoffMatrix title you them :rows :cols :cells :notes />` | Payoff table; best replies and stable outcomes are computed |
| `<Quiz :questions />` | Multiple choice with explanations |
| `<Reflection id prompt />` | Private note, saved in the browser. `id` must be unique |
| `<VideoEmbed id title author />` | Click-to-load YouTube |
| `<CourseProgress />` | Dashboard |
| `<GameBuilder />`, `<TournamentLab />`, … | One playable lab per module, in `components/labs/`, wrapped in `<LabFrame>` |

`LessonMeta` and `LessonFooter` are injected automatically. Do not add them in markdown.

## 2. Component data

- `actors`: `{ id, label (max 15 characters), icon }`, 2–4 of them.
- `steps`: `{ from, to, label (max 38 characters), say, kind }`. `kind`: `req` (default), `res` friendly reply, `event`
  announcement, `error` harm or refusal, `self`, `note`. Leave out `from` and `to` for a note.
- `say` is read aloud: plain text, short sentences, no abbreviations or symbols.
- `questions`: `{ q, options (3), answer (0-based), explain }`. Vary the position of the correct answer.
- `cells[row][col] = [yours, theirs]`, from 0 (awful) to 5 (great).
- Inside attributes use single-quoted strings and **typographic apostrophes (’)**. Never use double quotes or blank lines there.

`npm run verify:lessons` checks all of this.

## 3. Writing style

- Second person, short sentences, everyday scenes, gentle humour. 600–1,000 words of prose.
- Name the concept *after* the reader has felt it.
- Varied names and family forms. No villains by gender, nation or job.
- Quote ancient texts by paraphrase, and name the source. Never invent proverbs.
- Hedge research: "often", "in many experiments".
- Emojis in headings only for `▶ Walkthrough` and `🎬 Watch`.

## 4. Labs

- Rules go into `theme/games/engine.ts` when a lab text makes claims about them, with a test in `test/engine.test.ts`.
- `lab.md`: goal, the component, 2–4 steps with "What you should see" in `::: details`, a reflection, a recap.
- Never use real money, and never present gambling as attractive.

## 5. Videos

Only IDs that pass `node scripts/verify-videos.mjs <id>`, with the exact title and author that it prints. 0–2 per lesson.
