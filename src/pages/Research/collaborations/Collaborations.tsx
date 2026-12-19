   
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  Users,
  FlaskConical,
  CalendarDays,
  MapPin,
  Bookmark,
  ArrowUpRight,
  Filter,
  Clock,
  GraduationCap,
  Building2,
  X,
} from 'lucide-react'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import './Collaborations.css'

type CollaborationStatus = 'Open' | 'In Progress' | 'Closed'

type Collaboration = {
  id: number
  title: string
  description: string
  researchArea: string
  projectType: string
  leadName: string
  leadDesignation: string
  institution: string
  location: string
  requiredRoles: string[]
  currentMembers: number
  targetMembers: number
  status: CollaborationStatus
  postedDate: string
  deadline: string
  featured?: boolean
}

const collaborations: Collaboration[] = [
  {
    id: 1,
    title: 'Development of Novel Herbal Formulations',
    description:
      'Seeking pharmacy researchers interested in developing and evaluating herbal formulations using selected medicinal plants. The collaboration will involve formulation development, phytochemical screening, and quality evaluation.',
    researchArea: 'Pharmacognosy',
    projectType: 'Experimental Research',
    leadName: 'Priya Nair',
    leadDesignation: 'Research Associate',
    institution: 'Centre for Herbal Research',
    location: 'Bengaluru, India',
    requiredRoles: [
      'M.Pharm Students',
      'Research Scholars',
      'Pharmacognosy Researchers',
    ],
    currentMembers: 2,
    targetMembers: 5,
    status: 'Open',
    postedDate: 'November 2026',
    deadline: '30 November 2026',
    featured: true,
  },
  {
    id: 2,
    title: 'Targeted Drug Delivery Using Nanotechnology',
    description:
      'An interdisciplinary research initiative exploring nanocarrier-based drug delivery systems. Interested researchers can contribute to formulation development, characterization, and literature review.',
    researchArea: 'Pharmaceutics',
    projectType: 'Interdisciplinary Research',
    leadName: 'Dr. Ananya Sharma',
    leadDesignation: 'Associate Professor',
    institution: 'Institute of Pharmaceutical Sciences',
    location: 'Delhi, India',
    requiredRoles: [
      'M.Pharm Students',
      'PhD Scholars',
      'Research Professionals',
    ],
    currentMembers: 3,
    targetMembers: 6,
    status: 'Open',
    postedDate: 'October 2026',
    deadline: '15 December 2026',
    featured: true,
  },
  {
    id: 3,
    title: 'Adverse Drug Reaction Monitoring Study',
    description:
      'A research collaboration focused on pharmacovigilance practices, adverse drug reaction reporting, and medicine safety awareness. Contributors will assist with research documentation and analysis.',
    researchArea: 'Pharmacovigilance',
    projectType: 'Observational Research',
    leadName: 'Rahul Mehta',
    leadDesignation: 'Doctoral Research Scholar',
    institution: 'National Institute of Pharmaceutical Education',
    location: 'Mohali, India',
    requiredRoles: [
      'Pharmacy Students',
      'Clinical Researchers',
      'Pharmacology Scholars',
    ],
    currentMembers: 3,
    targetMembers: 5,
    status: 'Open',
    postedDate: 'October 2026',
    deadline: '20 December 2026',
  },
  {
    id: 4,
    title: 'Analytical Method Development for Drug Evaluation',
    description:
      'A collaborative academic project involving analytical method development, validation, and pharmaceutical quality evaluation.',
    researchArea: 'Pharmaceutical Chemistry',
    projectType: 'Laboratory Research',
    leadName: 'Aarav Deshmukh',
    leadDesignation: 'M.Pharm Student',
    institution: 'College of Pharmaceutical Sciences',
    location: 'Pune, India',
    requiredRoles: [
      'Analytical Chemistry Students',
      'Research Scholars',
    ],
    currentMembers: 2,
    targetMembers: 4,
    status: 'In Progress',
    postedDate: 'September 2026',
    deadline: '10 December 2026',
  },
  {
    id: 5,
    title: 'Clinical Research Literature Review',
    description:
      'A collaborative literature review examining recent developments in clinical pharmacy research and evidence-based medicine.',
    researchArea: 'Clinical Research',
    projectType: 'Review Research',
    leadName: 'Dr. Kavita Patel',
    leadDesignation: 'Professor',
    institution: 'School of Pharmacy',
    location: 'Ahmedabad, India',
    requiredRoles: [
      'Pharm.D Students',
      'Pharmacy Researchers',
      'Research Scholars',
    ],
    currentMembers: 4,
    targetMembers: 4,
    status: 'Closed',
    postedDate: 'August 2026',
    deadline: '30 October 2026',
  },
]

const researchAreas = [
  'All Research Areas',
  'Pharmaceutics',
  'Pharmacology',
  'Pharmacognosy',
  'Pharmaceutical Chemistry',
  'Pharmacovigilance',
  'Clinical Research',
]

const statuses = ['All Statuses', 'Open', 'In Progress', 'Closed']

function Collaborations() {
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedArea, setSelectedArea] = useState('All Research Areas')
  const [selectedStatus, setSelectedStatus] = useState('All Statuses')
  const [savedCollaborations, setSavedCollaborations] = useState<number[]>([])

  const filteredCollaborations = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()

    return collaborations.filter((collaboration) => {
      const matchesSearch =
        !query ||
        collaboration.title.toLowerCase().includes(query) ||
        collaboration.description.toLowerCase().includes(query) ||
        collaboration.researchArea.toLowerCase().includes(query) ||
        collaboration.leadName.toLowerCase().includes(query) ||
        collaboration.institution.toLowerCase().includes(query) ||
        collaboration.requiredRoles.some((role) =>
          role.toLowerCase().includes(query),
        )

      const matchesArea =
        selectedArea === 'All Research Areas' ||
        collaboration.researchArea === selectedArea

      const matchesStatus =
        selectedStatus === 'All Statuses' ||
        collaboration.status === selectedStatus

      return matchesSearch && matchesArea && matchesStatus
    })
  }, [searchQuery, selectedArea, selectedStatus])

  const openCount = collaborations.filter(
    (item) => item.status === 'Open',
  ).length

  const toggleSave = (id: number) => {
    setSavedCollaborations((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    )
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedArea('All Research Areas')
    setSelectedStatus('All Statuses')
  }

  return (
    <div className="collaborations-page">
      <Header />

      <main className="collaborations-main">
        <div className="collaborations-layout">
          <aside className="collaborations-left">
            <Sidebar />
          </aside>

          <section className="collaborations-content">
            <div className="collaborations-heading">
              <div>
                <span className="collaborations-eyebrow">
                  PHARMALINK RESEARCH NETWORK
                </span>

                <h1>Research Collaborations</h1>

                <p>
                  Discover research opportunities, connect with
                  researchers, and contribute to meaningful pharmaceutical
                  research.
                </p>
              </div>

              <div className="collaborations-heading-icon">
                <Users size={28} />
              </div>
            </div>

            <div className="collaborations-stats">
              <div className="collaborations-stat">
                <span>Total Opportunities</span>
                <strong>{collaborations.length}</strong>
              </div>

              <div className="collaborations-stat">
                <span>Open Opportunities</span>
                <strong>{openCount}</strong>
              </div>

              <div className="collaborations-stat">
                <span>Saved Opportunities</span>
                <strong>{savedCollaborations.length}</strong>
              </div>
            </div>

            <div className="collaborations-search-panel">
              <div className="collaborations-search">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search opportunities, research areas, institutions..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="collaborations-filters">
                <div className="collaborations-filter">
                  <Filter size={15} />

                  <select
                    value={selectedArea}
                    onChange={(event) =>
                      setSelectedArea(event.target.value)
                    }
                    aria-label="Filter by research area"
                  >
                    {researchAreas.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="collaborations-filter">
                  <Clock size={15} />

                  <select
                    value={selectedStatus}
                    onChange={(event) =>
                      setSelectedStatus(event.target.value)
                    }
                    aria-label="Filter by collaboration status"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="collaborations-results-heading">
              <div>
                <h2>Explore Opportunities</h2>
                <span>
                  {filteredCollaborations.length} opportunities found
                </span>
              </div>

              <span className="collaborations-saved-count">
                <Bookmark size={14} />
                {savedCollaborations.length} saved
              </span>
            </div>

            {filteredCollaborations.length > 0 ? (
              <div className="collaborations-list">
                {filteredCollaborations.map((collaboration) => {
                  const isSaved = savedCollaborations.includes(
                    collaboration.id,
                  )

                  const progress = Math.min(
                    100,
                    (collaboration.currentMembers /
                      collaboration.targetMembers) *
                      100,
                  )

                  return (
                    <article
                      className="collaboration-card"
                      key={collaboration.id}
                    >
                      <div className="collaboration-card-header">
                        <div className="collaboration-card-labels">
                          <span className="collaboration-area">
                            {collaboration.researchArea}
                          </span>

                          {collaboration.featured && (
                            <span className="collaboration-featured">
                              Featured
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          className={`collaboration-save-button ${
                            isSaved ? 'saved' : ''
                          }`}
                          onClick={() => toggleSave(collaboration.id)}
                          aria-label={
                            isSaved
                              ? 'Remove saved opportunity'
                              : 'Save opportunity'
                          }
                        >
                          <Bookmark
                            size={18}
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>

                      <h3>{collaboration.title}</h3>

                      <p className="collaboration-description">
                        {collaboration.description}
                      </p>

                      <div className="collaboration-lead">
                        <div className="collaboration-lead-avatar">
                          {collaboration.leadName
                            .split(' ')
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join('')}
                        </div>

                        <div>
                          <strong>{collaboration.leadName}</strong>
                          <span>{collaboration.leadDesignation}</span>
                        </div>
                      </div>

                      <div className="collaboration-meta">
                        <span>
                          <Building2 size={14} />
                          {collaboration.institution}
                        </span>

                        <span>
                          <MapPin size={14} />
                          {collaboration.location}
                        </span>

                        <span>
                          <CalendarDays size={14} />
                          Deadline: {collaboration.deadline}
                        </span>
                      </div>

                      <div className="collaboration-roles">
                        <span className="collaboration-section-label">
                          Looking for
                        </span>

                        <div>
                          {collaboration.requiredRoles.map((role) => (
                            <span key={role}>{role}</span>
                          ))}
                        </div>
                      </div>

                      <div className="collaboration-members">
                        <div className="collaboration-members-heading">
                          <span>
                            <Users size={14} />
                            Research team
                          </span>

                          <strong>
                            {collaboration.currentMembers}/
                            {collaboration.targetMembers} members
                          </strong>
                        </div>

                        <div className="collaboration-progress">
                          <span style={{ width: `${progress}%` }} />
                        </div>
                      </div>

                      <div className="collaboration-card-footer">
                        <div>
                          <span
                            className={`collaboration-status ${collaboration.status
                              .toLowerCase()
                              .replace(' ', '-')}`}
                          >
                            <span />
                            {collaboration.status}
                          </span>

                          <span className="collaboration-project-type">
                            <FlaskConical size={13} />
                            {collaboration.projectType}
                          </span>
                        </div>

                        <button
                          type="button"
                          className="collaboration-view-button"
                          onClick={() =>
                            navigate(
                              `/research/collaborations/${collaboration.id}`,
                            )
                          }
                        >
                          View Opportunity
                          <ArrowUpRight size={15} />
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="collaborations-empty">
                <GraduationCap size={36} />

                <h3>No opportunities found</h3>

                <p>
                  Try adjusting your search or filters to discover
                  available research collaborations.
                </p>

                <button type="button" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

export default Collaborations
