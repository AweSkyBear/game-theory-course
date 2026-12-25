// Checks that every lesson in docs/.vitepress/course.ts exists, that every module has a SPEC.md, that lessons
// contain the required building blocks, and that the data passed to the components is valid.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { modules, reference } from '../docs/.vitepress/course.ts'

const LAB_DIR = 'docs/.vitepress/theme/components/labs'
let problems = 0
const warn = (msg) => {
  problems++
  console.log('✘ ' + msg)
}
/** Attribute values are JS literals written by us, exactly as Vue will evaluate them. */
const data = (file, tag, name) => {
  const m = tag.match(new RegExp(`:${name}="([^"]*)"`))
  if (!m) return undefined
  try {
    return Function(`return (${m[1]})`)()
  } catch (e) {
    warn(`${file}: cannot parse :${name} (${e.message})`)
  }
}
const tags = (text, name) => [...text.matchAll(new RegExp(`<${name}\\b(?:[^>"]|"[^"]*")*/>`, 'g'))].map((m) => m[0])

const answers = [0, 0, 0]
let lessons = 0
let quizzes = 0

for (const m of modules) {
  const dir = join('docs', m.base)
  if (!existsSync(join(dir, 'SPEC.md'))) warn(`${dir}SPEC.md missing`)
  const listed = new Set(m.lessons.map((l) => `${l.slug}.md`).concat('SPEC.md'))
  for (const f of readdirSync(dir)) if (!listed.has(f)) warn(`${join(dir, f)} is not listed in course.ts`)
  if (m.lab && !existsSync(join(LAB_DIR, `${m.lab}.vue`))) warn(`${m.id}: lab component ${m.lab} missing`)

  for (const { slug } of m.lessons) {
    const file = join(dir, `${slug}.md`)
    if (!existsSync(file)) {
      warn(`${file} missing`)
      continue
    }
    const t = readFileSync(file, 'utf8')
    lessons++
    if (/^\d\d-/.test(slug)) {
      for (const need of ['<SequencePlayer', '<Quiz', '## Key takeaways']) if (!t.includes(need)) warn(`${file}: no ${need}`)
      if (m.id !== '12' && !t.includes('## Try this week')) warn(`${file}: no "Try this week"`)
      const words = t.split(/\s+/).length
      if (words < (m.id === '12' ? 600 : 700)) // capstone pages are mostly worksheet
        warn(`${file}: only ${words} words`)
    }
    if (slug === 'lab' && !t.includes(`<${m.lab} />`)) warn(`${file}: <${m.lab} /> not used`)

    for (const tag of tags(t, 'SequencePlayer')) {
      if (/\n\s*\n/.test(tag)) warn(`${file}: blank line inside <SequencePlayer>`)
      const actors = data(file, tag, 'actors') ?? []
      const ids = actors.map((a) => a.id)
      for (const a of actors) if (a.label.length > 15) warn(`${file}: actor label too long: ${a.label}`)
      for (const s of data(file, tag, 'steps') ?? []) {
        if (!s.say) warn(`${file}: step without caption: ${s.label}`)
        if ((s.label?.length ?? 0) > 38) warn(`${file}: label over 38 characters: ${s.label}`)
        for (const id of [s.from, s.to]) if (id && !ids.includes(id)) warn(`${file}: unknown actor ${id}`)
        if (!s.from !== !s.to) warn(`${file}: step needs both from and to: ${s.label}`)
      }
    }
    for (const tag of tags(t, 'Quiz')) {
      for (const q of data(file, tag, 'questions') ?? []) {
        quizzes++
        answers[q.answer]++
        if (!q.options[q.answer]) warn(`${file}: bad answer index: ${q.q}`)
        if (!q.explain) warn(`${file}: no explanation: ${q.q}`)
      }
    }
    for (const tag of tags(t, 'PayoffMatrix')) {
      const rows = data(file, tag, 'rows')
      const cols = data(file, tag, 'cols')
      const cells = data(file, tag, 'cells')
      if (cells?.length !== rows?.length || cells?.some((r) => r.length !== cols.length)) warn(`${file}: payoff table has the wrong shape`)
      data(file, tag, 'notes')
    }
    for (const name of ['SequencePlayer', 'Quiz', 'PayoffMatrix']) {
      const opened = t.split(`<${name}`).length - 1
      if (opened !== tags(t, name).length) warn(`${file}: a <${name}> tag is malformed`)
    }
  }
}
for (const p of reference.pages) if (!existsSync(`docs/reference/${p.slug}.md`)) warn(`reference/${p.slug}.md missing`)

console.log(problems ? `\n${problems} problem(s)` : `✔ ${modules.length} modules, ${lessons} pages, ${quizzes} quiz questions look complete`)
console.log(`  correct answers by position: ${answers.join(' / ')}`)
process.exit(problems ? 1 : 0)
