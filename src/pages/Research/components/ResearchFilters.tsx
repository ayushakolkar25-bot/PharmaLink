
import {
  ArrowDownWideNarrow,
  TrendingUp,
} from 'lucide-react'

export type ResearchFilterType =
  | 'For You'
  | 'Trending'
  | 'Recently Published'
  | 'Projects'

interface ResearchFiltersProps {
  activeFilter: ResearchFilterType
  onFilterChange: (filter: ResearchFilterType) => void
}

const filters: ResearchFilterType[] = [
  'For You',
  'Trending',
  'Recently Published',
  'Projects',
]

function ResearchFilters({
  activeFilter,
  onFilterChange,
}: ResearchFiltersProps) {
  return (
    <div className="research-feed-controls">
      <div
        className="research-filter-tabs"
        role="tablist"
        aria-label="Research filters"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={activeFilter === filter}
            className={activeFilter === filter ? 'active' : ''}
            onClick={() => onFilterChange(filter)}
          >
            {filter === 'Trending' && (
              <TrendingUp size={14} />
            )}
            {filter}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="research-sort-button"
        title="Sort research"
        disabled
      >
        <ArrowDownWideNarrow size={15} />
        Sort
      </button>
    </div>
  )
}

export default ResearchFilters
