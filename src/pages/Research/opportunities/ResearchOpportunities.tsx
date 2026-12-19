
import { useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  FlaskConical,
  GraduationCap,
  Users,
} from 'lucide-react'

import './ResearchOpportunities.css'

type Opportunity = {
  id: number
  title: string
  organization: string
  category: string
  deadline: string
  type: 'Research' | 'Fellowship' | 'Collaboration' | 'Grant'
  icon: 'research' | 'fellowship' | 'collaboration' | 'grant'
}

const opportunities: Opportunity[] = [
  {
    id: 1,
    title: 'Pharmaceutical Research Fellowship',
    organization: 'Academic Research Programme',
    category: 'Fellowship',
    deadline: '30 November 2026',
    type: 'Fellowship',
    icon: 'fellowship',
  },
  {
    id: 2,
    title: 'Collaborative Drug Discovery Project',
    organization: 'Research Collaboration Network',
    category: 'Collaboration',
    deadline: '15 December 2026',
    type: 'Collaboration',
    icon: 'collaboration',
  },
  {
    id: 3,
    title: 'Emerging Researchers Grant',
    organization: 'Research Funding Programme',
    category: 'Grant',
    deadline: '20 December 2026',
    type: 'Grant',
    icon: 'grant',
  },
]

type ResearchOpportunitiesProps = {
  limit?: number
  title?: string
  showViewAll?: boolean
  onViewAll?: () => void
}

function ResearchOpportunities({
  limit = 3,
  title = 'Research Opportunities',
  showViewAll = true,
  onViewAll,
}: ResearchOpportunitiesProps) {
  const navigate = useNavigate()

  const displayedOpportunities = opportunities.slice(
    0,
    Math.max(0, limit),
  )

  const getOpportunityIcon = (icon: Opportunity['icon']) => {
    switch (icon) {
      case 'research':
        return <FlaskConical size={17} />

      case 'fellowship':
        return <GraduationCap size={17} />

      case 'collaboration':
        return <Users size={17} />

      case 'grant':
        return <BriefcaseBusiness size={17} />

      default:
        return <FlaskConical size={17} />
    }
  }

  const handleViewAll = () => {
    if (onViewAll) {
      onViewAll()
      return
    }

    navigate('/research/collaborations')
  }

  const handleOpportunityClick = () => {
    navigate('/research/collaborations')
  }

  return (
    <section className="research-opportunities">
      <div className="research-opportunities-header">
        <div>
          <span className="research-opportunities-eyebrow">
            DISCOVER
          </span>

          <h3>{title}</h3>
        </div>

        <span className="research-opportunities-icon">
          <BriefcaseBusiness size={18} />
        </span>
      </div>

      <div className="research-opportunities-list">
        {displayedOpportunities.length > 0 ? (
          displayedOpportunities.map((opportunity) => (
            <article
              className="research-opportunity-item"
              key={opportunity.id}
            >
              <div className={`research-opportunity-icon ${opportunity.icon}`}>
                {getOpportunityIcon(opportunity.icon)}
              </div>

              <div className="research-opportunity-content">
                <span className="research-opportunity-category">
                  {opportunity.category}
                </span>

                <h4>{opportunity.title}</h4>

                <p>{opportunity.organization}</p>

                <span className="research-opportunity-deadline">
                  <CalendarDays size={12} />
                  Deadline: {opportunity.deadline}
                </span>

                <button
                  type="button"
                  className="research-opportunity-action"
                  onClick={handleOpportunityClick}
                >
                  Explore opportunity
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="research-opportunities-empty">
            <BriefcaseBusiness size={24} />

            <p>No opportunities available right now.</p>
          </div>
        )}
      </div>

      {showViewAll && (
        <button
          type="button"
          className="research-opportunities-view-all"
          onClick={handleViewAll}
        >
          Explore all opportunities
          <ArrowUpRight size={15} />
        </button>
      )}

      <p className="research-opportunities-disclaimer">
        Illustrative opportunities for demonstration. Actual listings
        will be published after verification.
      </p>
    </section>
  )
}

export default ResearchOpportunities
