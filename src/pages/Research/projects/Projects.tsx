
import { useMemo, useState } from 'react'
import {
  Search,
  Plus,
  FlaskConical,
  Users,
  CalendarDays,
  ArrowRight,
  SlidersHorizontal,
  FolderOpen,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import './Projects.css'

type ProjectStatus =
  | 'Open for Collaboration'
  | 'Ongoing'
  | 'Completed'

interface ResearchProject {
  id: number
  title: string
  description: string
  category: string
  institution: string
  leadResearcher: string
  collaborators: number
  status: ProjectStatus
  date: string
  tags: string[]
}

const projects: ResearchProject[] = [
  {
    id: 1,
    title: 'Development of Novel Herbal Formulations',
    description:
      'Exploring the development, preparation and evaluation of herbal formulations using selected medicinal plant extracts.',
    category: 'Pharmacognosy',
    institution: 'Academic Research',
    leadResearcher: 'Research Team',
    collaborators: 3,
    status: 'Open for Collaboration',
    date: 'Ongoing',
    tags: ['Herbal Research', 'Formulation', 'Medicinal Plants'],
  },
  {
    id: 2,
    title: 'Targeted Drug Delivery Using Nanotechnology',
    description:
      'Investigating nanoparticle-based drug delivery approaches to improve drug targeting, bioavailability and therapeutic efficiency.',
    category: 'Pharmaceutics',
    institution: 'Academic Research',
    leadResearcher: 'Research Team',
    collaborators: 5,
    status: 'Ongoing',
    date: 'Ongoing',
    tags: ['Nanotechnology', 'Drug Delivery'],
  },
  {
    id: 3,
    title: 'Adverse Drug Reaction Monitoring',
    description:
      'A project focused on understanding adverse drug reactions and exploring methods to improve pharmacovigilance practices.',
    category: 'Pharmacovigilance',
    institution: 'Academic Research',
    leadResearcher: 'Research Team',
    collaborators: 2,
    status: 'Open for Collaboration',
    date: 'Recently started',
    tags: ['Drug Safety', 'ADR', 'Patient Safety'],
  },
  {
    id: 4,
    title: 'Novel Analytical Methods for Drug Evaluation',
    description:
      'Studying analytical techniques for the identification, quantification and quality assessment of pharmaceutical compounds.',
    category: 'Pharmaceutical Chemistry',
    institution: 'Academic Research',
    leadResearcher: 'Research Team',
    collaborators: 4,
    status: 'Completed',
    date: 'Completed',
    tags: ['Analytical Chemistry', 'Drug Analysis'],
  },
]

const categories = [
  'All Projects',
  'Pharmacology',
  'Pharmaceutics',
  'Pharmacognosy',
  'Pharmaceutical Chemistry',
  'Pharmacovigilance',
  'Clinical Research',
  'Biotechnology',
]

const statusFilters = [
  'All Status',
  'Open for Collaboration',
  'Ongoing',
  'Completed',
]

function Projects() {
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] =
    useState('All Projects')
  const [selectedStatus, setSelectedStatus] =
    useState('All Status')

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const query = searchQuery.toLowerCase().trim()

      const matchesSearch =
        !query ||
        [
          project.title,
          project.description,
          project.category,
          project.institution,
          project.leadResearcher,
          ...project.tags,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query)

      const matchesCategory =
        selectedCategory === 'All Projects' ||
        project.category === selectedCategory

      const matchesStatus =
        selectedStatus === 'All Status' ||
        project.status === selectedStatus

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      )
    })
  }, [searchQuery, selectedCategory, selectedStatus])

  function clearFilters() {
    setSearchQuery('')
    setSelectedCategory('All Projects')
    setSelectedStatus('All Status')
  }

  return (
    <div className="projects-page">
      <Header />

      <main className="projects-main">
        <div className="projects-layout">

          {/* LEFT SIDEBAR */}
          <aside className="projects-left-column">
            <Sidebar />
          </aside>

          {/* MAIN CONTENT */}
          <section className="projects-content">

            {/* PAGE INTRODUCTION */}
            <div className="projects-heading">
              <div>
                <span className="projects-eyebrow">
                  PHARMALINK RESEARCH
                </span>

                <h1>Research Projects</h1>

                <p>
                  Discover ongoing research, explore academic
                  initiatives and collaborate with pharmacy
                  professionals on meaningful projects.
                </p>
              </div>

              <button
                type="button"
                className="projects-create-button"
                onClick={() =>
                  navigate('/research/create-project')
                }
              >
                <Plus size={17} />
                Create Project
              </button>
            </div>

            {/* PROJECT OVERVIEW */}
            <div className="projects-overview">

              <div className="projects-overview-card">
                <div className="projects-overview-icon">
                  <FolderOpen size={20} />
                </div>

                <div>
                  <span>Total Projects</span>
                  <h3>{projects.length}</h3>
                </div>
              </div>

              <div className="projects-overview-card">
                <div className="projects-overview-icon">
                  <Users size={20} />
                </div>

                <div>
                  <span>Open for Collaboration</span>
                  <h3>
                    {
                      projects.filter(
                        (project) =>
                          project.status ===
                          'Open for Collaboration',
                      ).length
                    }
                  </h3>
                </div>
              </div>

              <div className="projects-overview-card">
                <div className="projects-overview-icon">
                  <FlaskConical size={20} />
                </div>

                <div>
                  <span>Ongoing Projects</span>
                  <h3>
                    {
                      projects.filter(
                        (project) =>
                          project.status === 'Ongoing',
                      ).length
                    }
                  </h3>
                </div>
              </div>

            </div>

            {/* SEARCH */}
            <div className="projects-search-section">
              <div className="projects-search-box">
                <Search size={19} />

                <input
                  type="text"
                  placeholder="Search projects, topics, research areas..."
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  aria-label="Search research projects"
                />
              </div>
            </div>

            {/* FILTERS */}
            <div className="projects-filter-section">
              <div className="projects-section-heading">
                <div>
                  <h2>Explore Projects</h2>
                  <p>
                    Find research initiatives that match
                    your interests.
                  </p>
                </div>

                <SlidersHorizontal size={19} />
              </div>

              <div className="projects-filter-controls">
                <div className="projects-category-filters">
                  {categories.map((category) => (
                    <button
                      type="button"
                      key={category}
                      className={
                        selectedCategory === category
                          ? 'active'
                          : ''
                      }
                      onClick={() =>
                        setSelectedCategory(category)
                      }
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <select
                  value={selectedStatus}
                  onChange={(event) =>
                    setSelectedStatus(event.target.value)
                  }
                  aria-label="Filter projects by status"
                  className="projects-status-select"
                >
                  {statusFilters.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* PROJECT RESULTS */}
            <div className="projects-results">

              <div className="projects-results-heading">
                <h3>Available Projects</h3>

                <span>
                  {filteredProjects.length} projects found
                </span>
              </div>

              {filteredProjects.length > 0 ? (
                <div className="projects-grid">
                  {filteredProjects.map((project) => (
                    <article
                      className="project-item-card"
                      key={project.id}
                    >
                      <div className="project-item-top">
                        <span className="project-category">
                          <FlaskConical size={13} />
                          {project.category}
                        </span>

                        <span
                          className={`project-status ${
                            project.status ===
                            'Open for Collaboration'
                              ? 'open'
                              : project.status === 'Completed'
                                ? 'completed'
                                : 'ongoing'
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <h3>{project.title}</h3>

                      <p className="project-description">
                        {project.description}
                      </p>

                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>

                      <div className="project-information">
                        <div>
                          <Users size={15} />
                          <span>
                            {project.collaborators} collaborators
                          </span>
                        </div>

                        <div>
                          <CalendarDays size={15} />
                          <span>{project.date}</span>
                        </div>
                      </div>

                      <div className="project-card-footer">
                        <div className="project-lead">
                          <span>Led by</span>
                          <strong>
                            {project.leadResearcher}
                          </strong>
                        </div>

                        <button
                          type="button"
                          className="project-view-button"
                          onClick={() =>
                            navigate(
                              `/research/projects/${project.id}`,
                            )
                          }
                        >
                          View Project
                          <ArrowRight size={15} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="projects-empty-state">
                  <div>
                    <Search size={25} />
                  </div>

                  <h3>No projects found</h3>

                  <p>
                    We couldn't find projects matching your
                    search or selected filters.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </button>
                </div>
              )}

            </div>

          </section>
        </div>
      </main>
    </div>
  )
}

export default Projects
