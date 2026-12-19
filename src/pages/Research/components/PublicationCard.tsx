
import {
  Bookmark,
  BookOpen,
  Building2,
  CalendarDays,
  ArrowUpRight,
  Users,
} from 'lucide-react'

export type PublicationCardData = {
  id: string | number
  title: string
  abstract: string
  category: string
  journal: string
  authors: string[]
  institution?: string
  publicationDate: string
  tags?: string[]
  doi?: string
  publicationType?: string
}

type PublicationCardProps = {
  publication: PublicationCardData
  isSaved?: boolean
  onSave?: (id: string | number) => void
  onView?: (id: string | number) => void
}

function PublicationCard({
  publication,
  isSaved = false,
  onSave,
  onView,
}: PublicationCardProps) {
  const displayedAuthors = publication.authors.slice(0, 3)
  const remainingAuthors = publication.authors.length - 3

  return (
    <article className="research-publication-card">
      <div className="research-publication-card-top">
        <span className="research-publication-category">
          <BookOpen size={13} />
          {publication.category}
        </span>

        <button
          type="button"
          className={`research-publication-save ${
            isSaved ? 'saved' : ''
          }`}
          onClick={() => onSave?.(publication.id)}
          aria-label={
            isSaved ? 'Unsave publication' : 'Save publication'
          }
          title={isSaved ? 'Remove from saved publications' : 'Save publication'}
        >
          <Bookmark
            size={18}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <h3 className="research-publication-title">
        {publication.title}
      </h3>

      <p className="research-publication-abstract">
        {publication.abstract}
      </p>

      {publication.tags && publication.tags.length > 0 && (
        <div className="research-publication-tags">
          {publication.tags.slice(0, 4).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}

      <div className="research-publication-journal">
        <BookOpen size={15} />

        <div>
          <span>Published in</span>
          <strong>{publication.journal}</strong>
        </div>
      </div>

      <div className="research-publication-information">
        <div>
          <Users size={14} />

          <span>
            {displayedAuthors.join(', ')}
            {remainingAuthors > 0 &&
              ` + ${remainingAuthors} more`}
          </span>
        </div>

        {publication.institution && (
          <div>
            <Building2 size={14} />
            <span>{publication.institution}</span>
          </div>
        )}

        <div>
          <CalendarDays size={14} />
          <span>{publication.publicationDate}</span>
        </div>
      </div>

      <div className="research-publication-card-footer">
        <div className="research-publication-type">
          {publication.publicationType || 'Research Publication'}
        </div>

        {publication.doi && (
          <span className="research-publication-doi">
            DOI available
          </span>
        )}
      </div>

      <button
        type="button"
        className="research-publication-view-button"
        onClick={() => onView?.(publication.id)}
      >
        View Publication
        <ArrowUpRight size={16} />
      </button>
    </article>
  )
}

export default PublicationCard
