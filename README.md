# Game Theory for Life

A free, playable course that turns game theory into everyday wisdom for work, money, love and community. It combines
Western ideas about character, rights and reason with Eastern ideas about harmony, duty and restraint, and every tool
comes with a moral check.

**13 modules · 36 core lessons · 11 playable labs · a personal capstone.** No maths and no coding needed.
Every lesson combines **text**, an **animated narrated walkthrough**, a **quiz** and progress tracking; many add
**payoff tables** and **curated videos**.

| # | Module | Lab |
| --- | --- | --- |
| 00 | Start Here: how to read a game, the moral compass | — |
| 01 | Thinking Strategically: payoffs, best replies, looking ahead | Game builder |
| 02 | Cooperation & Trust: prisoner's dilemma, tit for tat, forgiveness | Trust tournament |
| 03 | Coordination: focal points, stag hunt, chicken | Start something together |
| 04 | Negotiation & Fairness: fair splits, plan B, growing the pie | Make them an offer |
| 05 | Signals & Information: honest signals, lemons, commitment | Used-car lot |
| 06 | Career & Work: pay talks, free riders, office politics, leading people | Group project |
| 07 | Money & Markets: auctions, sales tactics, honest business, scams | Storage-unit auction |
| 08 | Family, Friends & Love: couples, parenting, repair, ageing parents | Misunderstanding game |
| 09 | Community & Society: commons, incentives, voting | Village lake |
| 10 | Self-Mastery & Luck: habits, risk, choosing your games | Friendly coin |
| 11 | East & West: two traditions, and living between cultures | Six dilemmas, three lenses |
| 12 | Capstone: a plan for one real situation in your life | Strategy planner |

## Run the site locally

Requires Node 24.

```bash
npm install
npm run docs:dev        # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run docs:build` / `docs:preview` | Build and preview the static site |
| `npm test` | Tests the game logic, including the claims made in the lab texts |
| `npm run verify:lessons` | Checks that every lesson exists and that its walkthroughs, quizzes and tables are valid |
| `npm run verify:videos` | Checks that every embedded YouTube video still exists (needs internet) |

## Deploy for free

**GitHub Pages:** push this folder to a public repository (branch `main`), then choose
**Settings → Pages → Source: GitHub Actions**. The workflow in
[`.github/workflows/deploy-docs.yml`](.github/workflows/deploy-docs.yml) does the rest.

**Netlify:** [`netlify.toml`](netlify.toml) is included. **Cloudflare Pages / Vercel:** build command
`npm run docs:build`, output `docs/.vitepress/dist`, env `NODE_VERSION=24`.

## Specs & contributing

Start with [SPEC.md](SPEC.md) (goals, values, curriculum), then [docs/SPEC.md](docs/SPEC.md) (components and authoring
guide). Each module has its own `SPEC.md`. The single source of truth for the curriculum is
[`docs/.vitepress/course.ts`](docs/.vitepress/course.ts).

## Privacy

Progress, notes and the capstone plan are stored only in the reader's browser (`localStorage`). YouTube is contacted only for
video thumbnails, and for the player once somebody presses play.
