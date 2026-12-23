export interface IdeaImage {
  id: number
  url: string
}

export interface Idea {
  id: number
  slug: string
  title: string
  published_at: string
  small_image: IdeaImage[]
  medium_image: IdeaImage[]
}

export interface IdeaMeta {
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number | null
  to: number | null
}

export interface IdeaResponse {
  data: Idea[]
  meta: IdeaMeta
}

export type SortOrder = 'newest' | 'oldest'

export interface ListState {
  page: number
  size: number
  sort: SortOrder
}
