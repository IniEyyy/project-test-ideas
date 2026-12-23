import type { IdeaMeta } from '../types'

interface Props {
  meta: IdeaMeta
  onPage: (page: number) => void
}

function pageItems(current: number, last: number): (number | 'gap')[] {
  if (last <= 7) return Array.from({ length: last }, (_, i) => i + 1)

  const pages = new Set<number>([1, last, current - 1, current, current + 1])
  if (current <= 3) [2, 3, 4].forEach((p) => pages.add(p))
  if (current >= last - 2) [last - 1, last - 2, last - 3].forEach((p) => pages.add(p))

  const sorted = [...pages].filter((p) => p >= 1 && p <= last).sort((a, b) => a - b)
  const out: (number | 'gap')[] = []
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('gap')
    out.push(p)
  })
  return out
}

export default function Pagination({ meta, onPage }: Props) {
  const { current_page: current, last_page: last, from, to, total } = meta

  return (
    <nav className="pagination" aria-label="Pagination">
      <p className="pagination__info">
        Showing {from ?? 0} - {to ?? 0} of {total}
      </p>
      <div className="pagination__pages">
        <button type="button" onClick={() => onPage(current - 1)} disabled={current <= 1}>
          Prev
        </button>
        {pageItems(current, last).map((item, index) =>
          item === 'gap' ? (
            <span key={`gap-${index}`} className="pagination__gap" aria-hidden="true">
              &hellip;
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={item === current ? 'is-active' : ''}
              aria-current={item === current ? 'page' : undefined}
              onClick={() => onPage(item)}
            >
              {item}
            </button>
          ),
        )}
        <button type="button" onClick={() => onPage(current + 1)} disabled={current >= last}>
          Next
        </button>
      </div>
    </nav>
  )
}
