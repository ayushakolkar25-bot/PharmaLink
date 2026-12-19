
import {
  Bookmark,
  BookOpen,
  CalendarDays,
  ExternalLink,
  FileText,
} from 'lucide-react'

export interface ResearchItem {
  id: number
  title: string
  description: string
  category: string
  type: 'publication' | 'project'
  source: 'external' | 'pharmalink'
  authors: string
  institution: string
  date: string
  tags: string[]
  status?: string
}

interface ResearchCardProps {
  item: ResearchItem
  isSaved: boolean
  onSave: (id: number) => void
}

function ResearchCard({
  item,
  isSaved,
  onSave,
}: ResearchCardProps) {
  const isProject = item.type === 'project'

  return (
    <article className="research-item-card">
      <div className="research-item-top">
        <span
          className={`research-item-type ${
            isProject ? 'project' : ''
          }`}
        >
          {isProject ? (
            <BookOpen size={13} />
          ) : (
            <FileText size={13} />
          )}

          {isProject ? 'Research Project' : 'Publication'}
        </span>

        <button
          type="button"
          className={`research-save-button ${
            isSaved ? 'saved' : ''
          }`}
          onClick={() => onSave(item.id)}
          aria-label={
            isSaved ? 'Remove saved research' : 'Save research'
          }
          aria-pressed={isSaved}
          title={isSaved ? 'Saved' : 'Save research'}
        >
          <Bookmark
            size={17}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <h3>{item.title}</h3>

      <div className="research-item-meta">
        <span>
          <BookOpen size={13} />
          {item.authors}
        </span>

        <span className="meta-separator">•</span>

        <span>{item.institution}</span>

        <span className="meta-separator">•</span>

        <span>
          <CalendarDays size={13} />
          {item.date}
        </span>
      </div>

      <p className="research-item-description">
        {item.description}
      </p>

      <div className="research-item-tags">
        <span className="research-category-tag">
          {item.category}
        </span>

        {item.tags.map((tag) => (
          <span
            className="research-category-tag"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="research-item-footer">
        <span className="research-source">
          {item.source === 'pharmalink'
            ? 'Published on PharmaLink'
            : 'External Research'}
        </span>

        {isProject && item.status ? (
          <span className="research-project-status">
            {item.status}
          </span>
        ) : (
          <span className="research-source">
            <ExternalLink size={12} />
            Publication
          </span>
        )}
      </div>
    </article>
  )
}

export default ResearchCard
