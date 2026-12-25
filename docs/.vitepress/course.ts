// Single source of truth for the curriculum.
// The sidebar, progress tracking and "next lesson" navigation are all generated from this file.
// Every lesson listed here MUST exist as `docs/<base><slug>.md`.

export interface Lesson {
  slug: string // file name without .md ('index' = overview page)
  title: string
  minutes: number // estimated reading + walkthrough time
}

export interface Module {
  id: string // '01'
  title: string
  base: string // url base, e.g. '/modules/01-thinking/'
  summary: string
  lab?: string // component name of the playable lab
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    id: '00',
    title: 'Start Here',
    base: '/start/',
    summary: 'How the course works, how to read a game, and the moral compass we steer by.',
    lessons: [
      { slug: 'index', title: 'Welcome & how to learn', minutes: 6 },
      { slug: 'reading-a-game', title: 'How to read a game', minutes: 8 },
      { slug: 'moral-compass', title: 'The moral compass', minutes: 8 },
    ],
  },
  {
    id: '01',
    title: 'Thinking Strategically',
    base: '/modules/01-thinking/',
    summary: 'Players, moves and payoffs: seeing the situation before you act in it.',
    lab: 'GameBuilder',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-players-moves-payoffs', title: 'Players, moves & payoffs', minutes: 10 },
      { slug: '02-best-replies', title: 'Best replies & stable outcomes', minutes: 12 },
      { slug: '03-look-ahead', title: 'Look ahead, reason back', minutes: 10 },
      { slug: 'lab', title: 'Lab: the game builder', minutes: 20 },
    ],
  },
  {
    id: '02',
    title: 'Cooperation & Trust',
    base: '/modules/02-cooperation/',
    summary: 'Why good people get stuck in bad outcomes, and how trust gets built anyway.',
    lab: 'TournamentLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-prisoners-dilemma', title: 'The prisoner’s dilemma', minutes: 10 },
      { slug: '02-repeated-games', title: 'Repeated games & tit for tat', minutes: 12 },
      { slug: '03-forgiveness-reputation', title: 'Forgiveness & reputation', minutes: 10 },
      { slug: 'lab', title: 'Lab: the trust tournament', minutes: 25 },
    ],
  },
  {
    id: '03',
    title: 'Coordination',
    base: '/modules/03-coordination/',
    summary: 'When everyone wants the same thing and still ends up in different places.',
    lab: 'StagHuntLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-focal-points', title: 'Focal points & conventions', minutes: 9 },
      { slug: '02-stag-hunt', title: 'The stag hunt: daring to trust', minutes: 10 },
      { slug: '03-chicken', title: 'Chicken: how to stop a showdown', minutes: 10 },
      { slug: 'lab', title: 'Lab: start something together', minutes: 20 },
    ],
  },
  {
    id: '04',
    title: 'Negotiation & Fairness',
    base: '/modules/04-negotiation/',
    summary: 'Getting a good deal that the other side is also glad they signed.',
    lab: 'UltimatumLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-fairness', title: 'Why fairness is strategic', minutes: 10 },
      { slug: '02-alternatives', title: 'Your best alternative', minutes: 11 },
      { slug: '03-grow-the-pie', title: 'Grow the pie before you cut it', minutes: 11 },
      { slug: 'lab', title: 'Lab: make them an offer', minutes: 20 },
    ],
  },
  {
    id: '05',
    title: 'Signals & Information',
    base: '/modules/05-signals/',
    summary: 'What to believe, how to be believed, and why kept promises are power.',
    lab: 'UsedCarLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-honest-signals', title: 'Honest signals', minutes: 10 },
      { slug: '02-hidden-information', title: 'When they know more than you', minutes: 10 },
      { slug: '03-commitment', title: 'Promises & credible commitment', minutes: 10 },
      { slug: 'lab', title: 'Lab: the used-car lot', minutes: 20 },
    ],
  },
  {
    id: '06',
    title: 'Career & Work',
    base: '/modules/06-career/',
    summary: 'Pay talks, teams, office politics and leading people, with a clean conscience.',
    lab: 'TeamProjectLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-asking-for-more', title: 'Interviews & asking for more', minutes: 12 },
      { slug: '02-free-riders', title: 'Teams & free riders', minutes: 10 },
      { slug: '03-office-politics', title: 'Office politics without the dirt', minutes: 11 },
      { slug: '04-leading-people', title: 'Leading people: trust, control & feedback', minutes: 11 },
      { slug: 'lab', title: 'Lab: the group project', minutes: 20 },
    ],
  },
  {
    id: '07',
    title: 'Money & Markets',
    base: '/modules/07-money/',
    summary: 'Auctions, sales tactics and scams: how not to win things you will regret.',
    lab: 'AuctionLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-auctions', title: 'Auctions & the winner’s curse', minutes: 11 },
      { slug: '02-pricing-games', title: 'Pricing games & sales tactics', minutes: 10 },
      { slug: '03-honest-business', title: 'Why honest business wins', minutes: 10 },
      { slug: '04-scams', title: 'Scams & rigged games', minutes: 11 },
      { slug: 'lab', title: 'Lab: the storage-unit auction', minutes: 20 },
    ],
  },
  {
    id: '08',
    title: 'Family, Friends & Love',
    base: '/modules/08-relationships/',
    summary: 'The longest games you will ever play, and why keeping score loses them.',
    lab: 'RepairLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-couples', title: 'Couples: same team, different wishes', minutes: 11 },
      { slug: '02-parenting', title: 'Children, promises & fair shares', minutes: 10 },
      { slug: '03-friends-repair', title: 'Friendship, conflict & repair', minutes: 10 },
      { slug: '04-parents-siblings', title: 'Ageing parents, siblings & inheritance', minutes: 12 },
      { slug: 'lab', title: 'Lab: the misunderstanding game', minutes: 20 },
    ],
  },
  {
    id: '09',
    title: 'Community & Society',
    base: '/modules/09-community/',
    summary: 'Shared kitchens, shared streets, shared planet: making “we” work.',
    lab: 'FisheryLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-commons', title: 'The tragedy (and triumph) of the commons', minutes: 11 },
      { slug: '02-norms-incentives', title: 'Norms, fines & incentives', minutes: 10 },
      { slug: '03-deciding-together', title: 'Voting & deciding together', minutes: 10 },
      { slug: 'lab', title: 'Lab: the village lake', minutes: 20 },
    ],
  },
  {
    id: '10',
    title: 'Self-Mastery & Luck',
    base: '/modules/10-self/',
    summary: 'Playing fair with your future self, and deciding well when luck has a vote.',
    lab: 'CoinLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-future-self', title: 'The game against your future self', minutes: 10 },
      { slug: '02-luck-and-risk', title: 'Luck, risk & staying in the game', minutes: 11 },
      { slug: '03-choosing-your-games', title: 'Choosing which games to play', minutes: 10 },
      { slug: 'lab', title: 'Lab: the friendly coin', minutes: 20 },
    ],
  },
  {
    id: '11',
    title: 'East & West',
    base: '/modules/11-east-west/',
    summary: 'Two great libraries of wisdom about living together, read side by side.',
    lab: 'DilemmaLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 2 },
      { slug: '01-western-wisdom', title: 'Western wisdom: character, rights & reason', minutes: 11 },
      { slug: '02-eastern-wisdom', title: 'Eastern wisdom: harmony, duty & restraint', minutes: 12 },
      { slug: '03-between-cultures', title: 'Working & living between cultures', minutes: 11 },
      { slug: 'lab', title: 'Lab: six dilemmas, three lenses', minutes: 25 },
    ],
  },
  {
    id: '12',
    title: 'Capstone: Your Life Strategy',
    base: '/modules/12-capstone/',
    summary: 'Take one real situation from your own life and design a wise, fair next move.',
    lab: 'StrategyPlanner',
    lessons: [
      { slug: 'index', title: 'Capstone overview', minutes: 4 },
      { slug: '01-map', title: 'Map your real game', minutes: 20 },
      { slug: '02-design', title: 'Design a better move', minutes: 20 },
      { slug: '03-act', title: 'Act, review, repeat', minutes: 15 },
    ],
  },
]

export const reference = {
  title: 'Reference',
  base: '/reference/',
  pages: [
    { slug: 'index', title: 'Reference home' },
    { slug: 'decision-guides', title: 'Decision guides' },
    { slug: 'cheatsheets', title: 'Cheat sheets' },
    { slug: 'glossary', title: 'Glossary' },
    { slug: 'resources', title: 'Further resources' },
  ],
}

export function lessonPath(m: Module, l: Lesson): string {
  return l.slug === 'index' ? m.base : `${m.base}${l.slug}`
}

export const allLessons = modules.flatMap((m) =>
  m.lessons.map((l) => ({ module: m, lesson: l, path: lessonPath(m, l) })),
)
