import type { LoadContext } from 'kiem/types'
import config from '../kiem.config.json'

const chapters = [
  { slug: 'intro', title: 'Getting started', demo: 'tiles', description: 'Build a responsive layout with three small CSS classes.' },
  { slug: 'stack', title: 'Stack', demo: 'stack', description: 'Arrange a list of items vertically with consistent spacing.' },
  { slug: 'cluster', title: 'Cluster', demo: 'cluster', description: 'Wrap tags and groups of controls onto as many lines as they need.' },
  { slug: 'tiles', title: 'Tiles', demo: 'tiles', description: 'Lay out a grid of cards that responds to the width of its container.' },
  { slug: 'spacing', title: 'Spacing', demo: 'cluster', description: 'Customise the gap between items without changing the layout rules.' }
]
const sources = import.meta.glob<string>('./content/*.md', { query: '?raw', eager: true, import: 'default' })

export const pages = chapters.map(entry => {
  const source = sources['./content/' + entry.slug + '.md']
  if (!source) throw Error('Missing guide ' + entry.slug)
  return { ...entry, source, href: entry.slug === 'intro' ? '/' : '/guide/' + entry.slug + '/' }
})

export function chapter(slug: string, markdown: LoadContext['markdown']) {
  const index = pages.findIndex(page => page.slug === slug)
  if (index < 0 || !markdown) throw Error('Unknown chapter or disabled Markdown')
  const current = pages[index]
  return {
    current,
    number: String(index + 1).padStart(2, '0'),
    body: markdown(current.source),
    next: pages[(index + 1) % pages.length],
    nav: pages.map(page => ({
      ...page,
      active: page.slug === slug ? 'page' : 'false',
      terms: (page.title + ' ' + page.description + ' ' + page.source).replace(/\s+/g, ' ').toLowerCase()
    })),
    meta: {
      title: current.title + ' · Trellis CSS',
      description: current.description,
      url: new URL(current.href, config.site).href,
      image: new URL('/trellis.svg', config.site).href
    }
  }
}
