import { useState } from 'react'
import type { Idea } from '../types'

const FALLBACK = `${import.meta.env.BASE_URL}placeholder.svg`

function formatDate(value: string): string {
  const date = new Date(value.replace(' ', 'T'))
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export default function IdeaCard({ idea }: { idea: Idea }) {
  const initial = idea.small_image?.[0]?.url ?? idea.medium_image?.[0]?.url ?? FALLBACK
  const [src, setSrc] = useState(initial)

  return (
    <article className="card">
      <div className="card__thumb">
        <img
          src={src}
          alt={idea.title}
          loading="lazy"
          decoding="async"
          width={400}
          height={300}
          onError={() => {
            if (src !== FALLBACK) setSrc(FALLBACK)
          }}
        />
      </div>
      <time className="card__date" dateTime={idea.published_at.replace(' ', 'T')}>
        {formatDate(idea.published_at)}
      </time>
      <h3 className="card__title" title={idea.title}>
        {idea.title}
      </h3>
    </article>
  )
}
