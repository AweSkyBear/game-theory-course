import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import LessonMeta from './components/LessonMeta.vue'
import LessonFooter from './components/LessonFooter.vue'
import './custom.css'

// Every other component is available in markdown under its file name.
const files = import.meta.glob('./components/**/*.vue', { eager: true, import: 'default' }) as Record<string, any>

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(LessonMeta),
      'doc-after': () => h(LessonFooter),
    })
  },
  enhanceApp({ app }) {
    for (const [path, component] of Object.entries(files)) {
      app.component(path.split('/').pop()!.replace('.vue', ''), component)
    }
  },
} satisfies Theme
