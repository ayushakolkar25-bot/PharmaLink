
import {
  FlaskConical,
  Plus,
  Search,
} from 'lucide-react'

interface ResearchHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onCreateProject?: () => void
}

function ResearchHeader({
  searchQuery,
  onSearchChange,
  onCreateProject,
}: ResearchHeaderProps) {
  return (
    <>
      <div className="research-welcome">
        <div>
          <span className="research-eyebrow">
            PHARMALINK RESEARCH
          </span>

          <h1>Explore Research</h1>

          <p>
            Discover scientific publications, explore ongoing
            projects, connect with researchers, and contribute
            to the advancement of pharmaceutical sciences.
          </p>
        </div>

        <button
          type="button"
          className="research-create-button"
          onClick={onCreateProject}
          disabled={!onCreateProject}
        >
          <Plus size={17} />
          Create Project
        </button>
      </div>

      <div className="research-search-card">
        <div className="research-search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search publications, research topics, projects..."
            value={searchQuery}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            aria-label="Search research"
          />

          <FlaskConical size={18} />
        </div>

        <p className="research-search-caption">
          Search across pharmaceutical research, publications,
          academic projects, and research topics.
        </p>
      </div>
    </>
  )
}

export default ResearchHeader
