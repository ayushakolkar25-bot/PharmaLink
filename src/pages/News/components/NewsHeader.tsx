
import { Newspaper, Search, X } from 'lucide-react'

interface NewsHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
}

function NewsHeader({
  searchQuery,
  onSearchChange
}: NewsHeaderProps) {
  return (
    <>
      <section className="news-page-heading">
        <div>
          <div className="news-eyebrow">
            <span className="news-eyebrow-line" />
            PHARMALINK EDITORIAL
          </div>

          <h1>PharmaLink News</h1>

          <p>
            Stay informed about pharmacy, healthcare,
            research and the pharmaceutical industry.
          </p>
        </div>

        <div className="news-heading-icon">
          <Newspaper size={30} strokeWidth={1.5} />
        </div>
      </section>

      <section className="news-search-section">
        <div className="news-search-box">
          <Search size={19} />

          <input
            type="search"
            value={searchQuery}
            onChange={event =>
              onSearchChange(event.target.value)
            }
            placeholder="Search news, research, industry topics..."
            aria-label="Search news"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={15} />
              Clear
            </button>
          )}
        </div>
      </section>
    </>
  )
}

export default NewsHeader
