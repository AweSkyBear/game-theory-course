import { defineConfig, type DefaultTheme } from 'vitepress'
import { modules, reference, lessonPath } from './course'

// For GitHub Pages project sites set DOCS_BASE=/<repo-name>/ (the deploy workflow does this automatically).
const base = process.env.DOCS_BASE || '/'
// Shown as the GitHub icon in the header when set. The deploy workflow sets it automatically.
const courseRepo = process.env.COURSE_REPO

const sidebar: DefaultTheme.SidebarItem[] = [
  { text: '🧭 Your progress', link: '/progress' },
  ...modules.map((m) => ({
    text: `${m.id} · ${m.title}`,
    collapsed: m.id !== '00',
    items: m.lessons.map((l) => ({
      text: l.slug === 'lab' ? `🧪 ${l.title}` : l.title,
      link: lessonPath(m, l),
    })),
  })),
  {
    text: `📚 ${reference.title}`,
    collapsed: true,
    items: reference.pages.map((p) => ({
      text: p.title,
      link: p.slug === 'index' ? reference.base : reference.base + p.slug,
    })),
  },
]

export default defineConfig({
  title: 'Game Theory for Life',
  description: 'Game theory for real life: a free, playable course on choosing well with other people.',
  base,
  cleanUrls: true,
  lang: 'en-US',
  srcExclude: ['**/SPEC.md', '**/README.md'],
  lastUpdated: false,
  head: [['link', { rel: 'icon', href: `${base}favicon.svg` }]],
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: 'Start', link: '/start/' },
      { text: 'Modules', link: '/progress' },
      { text: 'Capstone', link: '/modules/12-capstone/' },
      { text: 'Reference', link: '/reference/' },
    ],
    sidebar,
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    socialLinks: courseRepo ? [{ icon: 'github', link: courseRepo }] : [],
    footer: {
      message: 'Free & open course. Text, animated walkthroughs, curated videos and playable labs.',
    },
    docFooter: { prev: 'Previous', next: 'Next' },
  },
})
