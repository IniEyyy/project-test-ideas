import { PAGE_SIZES } from './api'
import type { ListState } from './types'

export const DEFAULT_STATE: ListState = { page: 1, size: 10, sort: 'newest' }

export function readState(search: string): ListState {
  const q = new URLSearchParams(search)
  const page = Number(q.get('page'))
  const size = Number(q.get('size'))
  const sort = q.get('sort')
  return {
    page: Number.isInteger(page) && page > 0 ? page : DEFAULT_STATE.page,
    size: (PAGE_SIZES as readonly number[]).includes(size) ? size : DEFAULT_STATE.size,
    sort: sort === 'oldest' || sort === 'newest' ? sort : DEFAULT_STATE.sort,
  }
}

export function writeState(state: ListState) {
  const q = new URLSearchParams({
    page: String(state.page),
    size: String(state.size),
    sort: state.sort,
  })
  window.history.pushState(state, '', `${window.location.pathname}?${q.toString()}`)
}
