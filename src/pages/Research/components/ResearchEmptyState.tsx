
import {
  FlaskConical,
  Search,
} from 'lucide-react'

interface ResearchEmptyStateProps {
  searchQuery?: string
  onClearFilters?: () => void
}

function ResearchEmptyState({
  searchQuery = '',
  onClearFilters,
}: ResearchEmptyStateProps) {
  const hasSearch = searchQuery.trim().length > 0

  return (
    <div className="research-empty-state">
      <div className="research-create-icon">
        {hasSearch ? (
          <Search size={23} />
        ) : (
          <FlaskConical size={23} />
        )}
      </div>

      <h3>
        {hasSearch
          ? 'No matching research found'
          : 'No research available'}
      </h3>

      <p>
        {hasSearch
          ? `We couldn't find research matching "${searchQuery}". Try different keywords or explore another research area.`
          : 'There are currently no research entries in this category. Explore other areas or check back later.'}
      </p>

      {onClearFilters && (
        <button
          type="button"
          className="research-create-button"
          onClick={onClearFilters}
        >
          Clear filters
        </button>
      )}
    </div>
  )
}

export default ResearchEmptyState
