
import {
  Bookmark,
  Users,
  Building2,
  CalendarDays,
  ArrowUpRight,
  FlaskConical,
} from 'lucide-react'

export type ProjectCardData = {
  id: string | number
  title: string
  description: string
  category: string
  institution: string
  leadName: string
  collaborators: number
  status: 'Open for Collaboration' | 'Ongoing' | 'Completed'
  date?: string
  tags?: string[]
}

type ProjectCardProps = {
  project: ProjectCardData
  isSaved?: boolean
  onSave?: (id: string | number) => void
  onView?: (id: string | number) => void
}

function ProjectCard({
  project,
  isSaved = false,
  onSave,
  onView,
}: ProjectCardProps) {
  const statusClass = project.status
    .toLowerCase()
    .replaceAll(' ', '-')

  return (
    <article className="research-project-card">
      <div className="research-project-card-top">
        <span className="research-project-category">
          <FlaskConical size={13} />
          {project.category}
        </span>

        <button
          type="button"
          className={`research-project-save ${isSaved ? 'saved' : ''}`}
          onClick={() => onSave?.(project.id)}
          aria-label={isSaved ? 'Unsave project' : 'Save project'}
          title={isSaved ? 'Remove from saved projects' : 'Save project'}
        >
          <Bookmark
            size={18}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <h3 className="research-project-title">
        {project.title}
      </h3>

      <p className="research-project-description">
        {project.description}
      </p>

      {project.tags && project.tags.length > 0 && (
        <div className="research-project-tags">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}

      <div className="research-project-information">
        <div>
          <Building2 size={15} />
          <span>{project.institution}</span>
        </div>

        <div>
          <Users size={15} />
          <span>
            {project.collaborators} collaborators
          </span>
        </div>

        <div>
          <CalendarDays size={15} />
          <span>{project.date || 'Date not specified'}</span>
        </div>
      </div>

      <div className="research-project-card-footer">
        <div className="research-project-lead">
          <span className="research-project-lead-avatar">
            {project.leadName
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()}
          </span>

          <div>
            <span className="research-project-lead-label">
              Project Lead
            </span>
            <strong>{project.leadName}</strong>
          </div>
        </div>

        <span
          className={`research-project-status ${statusClass}`}
        >
          <span />
          {project.status}
        </span>
      </div>

      <button
        type="button"
        className="research-project-view-button"
        onClick={() => onView?.(project.id)}
      >
        View Project
        <ArrowUpRight size={16} />
      </button>
    </article>
  )
}

export default ProjectCard
