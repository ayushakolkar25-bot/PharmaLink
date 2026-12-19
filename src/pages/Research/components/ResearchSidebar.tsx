
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  FlaskConical,
  GraduationCap,
  Microscope,
  Users,
} from 'lucide-react'

interface ResearchSidebarProps {
  selectedArea: string
  onAreaChange: (area: string) => void
  showAllAreas: boolean
  onToggleShowAllAreas: () => void
}

const researchAreas = [
  'Pharmacology',
  'Pharmaceutics',
  'Pharmacognosy',
  'Pharmaceutical Chemistry',
  'Pharmacovigilance',
  'Clinical Research',
  'Biotechnology',
  'Regulatory Affairs',
]

function ResearchSidebar({
  selectedArea,
  onAreaChange,
  showAllAreas,
  onToggleShowAllAreas,
}: ResearchSidebarProps) {
  const visibleAreas = showAllAreas
    ? researchAreas
    : researchAreas.slice(0, 5)

  return (
    <aside className="research-right-column">

      {/* Research Areas */}
      <section className="research-widget">
        <div className="research-widget-heading">
          <h3>Research Areas</h3>
          <Microscope size={18} />
        </div>

        <div className="research-area-list">
          <button
            type="button"
            className={
              selectedArea === 'All research areas'
                ? 'active'
                : ''
            }
            onClick={() => onAreaChange('All research areas')}
          >
            <span>All Research Areas</span>
            <ArrowRight size={14} />
          </button>

          {visibleAreas.map((area) => (
            <button
              type="button"
              key={area}
              className={selectedArea === area ? 'active' : ''}
              onClick={() => onAreaChange(area)}
            >
              <span>{area}</span>
              <ArrowRight size={14} />
            </button>
          ))}
        </div>

        <button
          type="button"
          className="research-view-all"
          onClick={onToggleShowAllAreas}
        >
          {showAllAreas ? 'Show less' : 'View all areas'}
          <ArrowRight size={14} />
        </button>
      </section>

      {/* Research Opportunities */}
      <section className="research-widget">
        <div className="research-widget-heading">
          <h3>Research Opportunities</h3>
          <BriefcaseBusiness size={18} />
        </div>

        <div className="research-opportunity">
          <div className="research-opportunity-icon">
            <GraduationCap size={19} />
          </div>

          <div>
            <h4>Research Internships</h4>
            <p>
              Explore academic and industry research opportunities.
            </p>
          </div>
        </div>

        <div className="research-opportunity">
          <div className="research-opportunity-icon">
            <Users size={19} />
          </div>

          <div>
            <h4>Research Collaborations</h4>
            <p>
              Connect with researchers and find project collaborators.
            </p>
          </div>
        </div>

        <div className="research-opportunity">
          <div className="research-opportunity-icon">
            <BookOpen size={19} />
          </div>

          <div>
            <h4>Academic Projects</h4>
            <p>
              Discover projects and contribute to ongoing research.
            </p>
          </div>
        </div>
      </section>

      {/* Research Discovery */}
      <section className="research-widget">
        <div className="research-widget-heading">
          <h3>Research Discovery</h3>
          <FlaskConical size={18} />
        </div>

        <div className="research-discovery-item">
          <Microscope size={17} />
          <div>
            <h4>Emerging Research</h4>
            <p>
              Explore new developments across pharmaceutical sciences.
            </p>
          </div>
        </div>

        <div className="research-discovery-item">
          <BookOpen size={17} />
          <div>
            <h4>Scientific Publications</h4>
            <p>
              Discover published research and academic literature.
            </p>
          </div>
        </div>

        <div className="research-information">
          <strong>Research on PharmaLink</strong>
          <p>
            A shared space for discovering knowledge, connecting
            researchers, and contributing to pharmaceutical innovation.
          </p>
        </div>
      </section>

    </aside>
  )
}

export default ResearchSidebar
