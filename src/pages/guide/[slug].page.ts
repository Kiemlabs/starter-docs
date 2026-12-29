import type { LoadContext } from 'kiem/types'
import { chapter, pages } from '../../book'

export const paths = () => pages.slice(1).map(({ slug }) => ({ slug }))
export const load = ({ params, markdown }: LoadContext) => chapter(params.slug, markdown)
