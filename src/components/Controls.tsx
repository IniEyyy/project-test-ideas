import { PAGE_SIZES } from '../api'
import type { ListState, SortOrder } from '../types'

interface Props {
  state: ListState
  disabled?: boolean
  onChange: (patch: Partial<ListState>) => void
}

export default function Controls({ state, disabled, onChange }: Props) {
  return (
    <div className="controls">
      <label className="control">
        <span className="control__label">Show per page:</span>
        <select
          value={state.size}
          disabled={disabled}
          onChange={(event) => onChange({ size: Number(event.target.value), page: 1 })}
        >
          {PAGE_SIZES.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label className="control">
        <span className="control__label">Sort by:</span>
        <select
          value={state.sort}
          disabled={disabled}
          onChange={(event) => onChange({ sort: event.target.value as SortOrder, page: 1 })}
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </label>
    </div>
  )
}
