import type { LoadContext } from 'kiem/types'
import { chapter } from '../book'

export const load = ({ markdown }: LoadContext) => chapter('intro', markdown)
