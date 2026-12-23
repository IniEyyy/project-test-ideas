import type { IdeaResponse, ListState, SortOrder } from './types'

const API_BASE = import.meta.env.VITE_API_BASE ?? '/api'

export const PAGE_SIZES = [10, 20, 50] as const

export const SORT_PARAM: Record<SortOrder, string> = {
  newest: '-published_at',
  oldest: 'published_at',
}

export async function fetchIdeas(
  { page, size, sort }: ListState,
  signal?: AbortSignal,
): Promise<IdeaResponse> {
  const params = new URLSearchParams({
    'page[number]': String(page),
    'page[size]': String(size),
    sort: SORT_PARAM[sort],
  })
  params.append('append[]', 'small_image')
  params.append('append[]', 'medium_image')

  const res = await fetch(`${API_BASE}/ideas?${params.toString()}`, {
    signal,
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`)
  return res.json() as Promise<IdeaResponse>
}
