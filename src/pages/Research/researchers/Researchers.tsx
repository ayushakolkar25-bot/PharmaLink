
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  Users,
  GraduationCap,
  BookOpen,
  MapPin,
  Bookmark,
  ArrowUpRight,
  FlaskConical,
  Filter,
  X,
} from 'lucide-react'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import './Researchers.css'

type ResearcherRole =
  | 'Student'
  | 'Faculty'
  | 'Research Professional'
  | 'PhD Scholar'

type Researcher = {
  id: number
  name: string
  initials: string
  role: ResearcherRole
  designation: string
  institution: string
  location: string
  researchInterests: string[]
  publications: number
  projects: number
  bio: string
  availability: 'Open to Collaboration' | 'Not Available'
  featured?: boolean
}

const researchers: Researcher[] = [
  {
    id: 1,
    name: 'Dr. Ananya Sharma',
    initials: 'AS',
    role: 'Faculty',
    designation: 'Associate Professor',
    institution: 'Institute of Pharmaceutical Sciences',
    location: 'Delhi, India',
    researchInterests: [
      'Pharmaceutics',
      'Drug Delivery',
      'Nanotechnology',
    ],
    publications: 18,
    projects: 4,
    bio: 'Academic researcher interested in advanced drug delivery systems, pharmaceutical formulation development, and nanotechnology-based therapeutic approaches.',
    availability: 'Open to Collaboration',
    featured: true,
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    initials: 'RM',
    role: 'PhD Scholar',
    designation: 'Doctoral Research Scholar',
    institution: 'National Institute of Pharmaceutical Education',
    location: 'Mohali, India',
    researchInterests: [
      'Pharmacology',
      'Clinical Research',
      'Drug Safety',
    ],
    publications: 7,
    projects: 2,
    bio: 'Research scholar working on pharmacological research, clinical evaluation, and medicine safety.',
    availability: 'Open to Collaboration',
  },
  {
    id: 3,
    name: 'Priya Nair',
    initials: 'PN',
    role: 'Research Professional',
    designation: 'Research Associate',
    institution: 'Centre for Herbal Research',
    location: 'Bengaluru, India',
    researchInterests: [
      'Pharmacognosy',
      'Herbal Medicine',
      'Natural Products',
    ],
    publications: 11,
    projects: 3,
    bio: 'Research professional focused on medicinal plants, herbal formulation development, and natural product evaluation.',
    availability: 'Open to Collaboration',
    featured: true,
  },
  {
    id: 4,
    name: 'Aarav Deshmukh',
    initials: 'AD',
    role: 'Student',
    designation: 'M.Pharm Student',
    institution: 'College of Pharmaceutical Sciences',
    location: 'Pune, India',
    researchInterests: [
      'Pharmaceutical Chemistry',
      'Analytical Methods',
      'Quality Control',
    ],
    publications: 2,
    projects: 1,
    bio: 'Postgraduate pharmacy student interested in analytical method development and pharmaceutical quality assurance.',
    availability: 'Open to Collaboration',
  },
  {
    id: 5,
    name: 'Dr. Kavita Patel',
    initials: 'KP',
    role: 'Faculty',
    designation: 'Professor',
    institution: 'School of Pharmacy',
    location: 'Ahmedabad, India',
    researchInterests: [
      'Pharmacology',
      'Toxicology',
      'Pharmacovigilance',
    ],
    publications: 26,
    projects: 6,
    bio: 'Professor and academic researcher working in pharmacology, toxicology, and adverse drug reaction monitoring.',
    availability: 'Not Available',
  },
  {
    id: 6,
    name: 'Siddharth Joshi',
    initials: 'SJ',
    role: 'Student',
    designation: 'B.Pharm Student',
    institution: 'University of Pharmaceutical Sciences',
    location: 'Jaipur, India',
    researchInterests: [
      'Pharmaceutics',
      'Drug Formulation',
      'Biotechnology',
    ],
    publications: 1,
    projects: 2,
    bio: 'Undergraduate pharmacy student interested in pharmaceutical formulation, biotechnology, and collaborative research.',
    availability: 'Open to Collaboration',
  },
]

const roles = [
  'All Roles',
  'Student',
  'Faculty',
  'Research Professional',
  'PhD Scholar',
]

const researchAreas = [
  'All Research Areas',
  'Pharmaceutics',
  'Pharmacology',
  'Pharmacognosy',
  'Pharmaceutical Chemistry',
  'Drug Delivery',
  'Clinical Research',
  'Pharmacovigilance',
  'Nanotechnology',
]

function Researchers() {
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRole, setSelectedRole] = useState('All Roles')
  const [selectedArea, setSelectedArea] = useState('All Research Areas')
  const [collaborationOnly, setCollaborationOnly] = useState(false)
  const [savedResearchers, setSavedResearchers] = useState<number[]>([])

  const filteredResearchers = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()

    return researchers.filter((researcher) => {
      const matchesSearch =
        !query ||
        researcher.name.toLowerCase().includes(query) ||
        researcher.designation.toLowerCase().includes(query) ||
        researcher.institution.toLowerCase().includes(query) ||
        researcher.location.toLowerCase().includes(query) ||
        researcher.bio.toLowerCase().includes(query) ||
        researcher.researchInterests.some((interest) =>
          interest.toLowerCase().includes(query),
        )

      const matchesRole =
        selectedRole === 'All Roles' ||
        researcher.role === selectedRole

      const matchesArea =
        selectedArea === 'All Research Areas' ||
        researcher.researchInterests.some(
          (interest) =>
            interest.toLowerCase() === selectedArea.toLowerCase(),
        )

      const matchesAvailability =
        !collaborationOnly ||
        researcher.availability === 'Open to Collaboration'

      return (
        matchesSearch &&
        matchesRole &&
        matchesArea &&
        matchesAvailability
      )
    })
  }, [
    searchQuery,
    selectedRole,
    selectedArea,
    collaborationOnly,
  ])

  const toggleSave = (id: number) => {
    setSavedResearchers((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    )
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedRole('All Roles')
    setSelectedArea('All Research Areas')
    setCollaborationOnly(false)
  }

  return (
    <div className="researchers-page">
      <Header />

      <main className="researchers-main">
        <div className="researchers-layout">
          <aside className="researchers-left">
            <Sidebar />
          </aside>

          <section className="researchers-content">
            <div className="researchers-heading">
              <div>
                <span className="researchers-eyebrow">
                  PHARMALINK RESEARCH NETWORK
                </span>

                <h1>Discover Researchers</h1>

                <p>
                  Connect with pharmacy students, academic professionals,
                  and researchers working across pharmaceutical sciences.
                </p>
              </div>

              <div className="researchers-heading-icon">
                <Users size={28} />
              </div>
            </div>

            <div className="researchers-stats">
              <div className="researchers-stat">
                <div className="researchers-stat-icon">
                  <Users size={19} />
                </div>

                <div>
                  <strong>{researchers.length}</strong>
                  <span>Researchers</span>
                </div>
              </div>

              <div className="researchers-stat">
                <div className="researchers-stat-icon">
                  <BookOpen size={19} />
                </div>

                <div>
                  <strong>
                    {researchers.reduce(
                      (total, researcher) =>
                        total + researcher.publications,
                      0,
                    )}
                  </strong>
                  <span>Publications</span>
                </div>
              </div>

              <div className="researchers-stat">
                <div className="researchers-stat-icon">
                  <FlaskConical size={19} />
                </div>

                <div>
                  <strong>
                    {researchers.reduce(
                      (total, researcher) => total + researcher.projects,
                      0,
                    )}
                  </strong>
                  <span>Research Projects</span>
                </div>
              </div>
            </div>

            <div className="researchers-search-section">
              <div className="researchers-search">
                <Search size={19} />

                <input
                  type="text"
                  placeholder="Search by researcher, institution, expertise..."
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

              <div className="researchers-filters">
                <div className="researchers-filter">
                  <GraduationCap size={16} />

                  <select
                    value={selectedRole}
                    onChange={(event) =>
                      setSelectedRole(event.target.value)
                    }
                    aria-label="Filter by researcher role"
                  >
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="researchers-filter">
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
              </div>

              <label className="researchers-collaboration-filter">
                <input
                  type="checkbox"
                  checked={collaborationOnly}
                  onChange={(event) =>
                    setCollaborationOnly(event.target.checked)
                  }
                />

                <span>Open to collaboration only</span>
              </label>
            </div>

            <div className="researchers-results-heading">
              <div>
                <h2>Research Community</h2>
                <span>
                  {filteredResearchers.length} researchers found
                </span>
              </div>

              <span className="researchers-saved-count">
                <Bookmark size={14} />
                {savedResearchers.length} saved
              </span>
            </div>

            {filteredResearchers.length > 0 ? (
              <div className="researchers-grid">
                {filteredResearchers.map((researcher) => {
                  const isSaved = savedResearchers.includes(researcher.id)

                  return (
                    <article
                      className="researcher-card"
                      key={researcher.id}
                    >
                      <div className="researcher-card-top">
                        <div className="researcher-avatar">
                          {researcher.initials}
                        </div>

                        <button
                          type="button"
                          className={`researcher-save-button ${
                            isSaved ? 'saved' : ''
                          }`}
                          onClick={() => toggleSave(researcher.id)}
                          aria-label={
                            isSaved
                              ? 'Remove saved researcher'
                              : 'Save researcher'
                          }
                          title={
                            isSaved
                              ? 'Remove saved researcher'
                              : 'Save researcher'
                          }
                        >
                          <Bookmark
                            size={17}
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>

                      <div className="researcher-card-identity">
                        <h3>{researcher.name}</h3>

                        <span className="researcher-designation">
                          {researcher.designation}
                        </span>

                        <span className="researcher-role">
                          {researcher.role}
                        </span>
                      </div>

                      <div className="researcher-institution">
                        <GraduationCap size={15} />
                        <span>{researcher.institution}</span>
                      </div>

                      <div className="researcher-location">
                        <MapPin size={14} />
                        <span>{researcher.location}</span>
                      </div>

                      <p className="researcher-bio">
                        {researcher.bio}
                      </p>

                      <div className="researcher-interests">
                        <span className="researcher-section-label">
                          Research Interests
                        </span>

                        <div className="researcher-tags">
                          {researcher.researchInterests.map((interest) => (
                            <span key={interest}>{interest}</span>
                          ))}
                        </div>
                      </div>

                      <div className="researcher-card-stats">
                        <div>
                          <strong>{researcher.publications}</strong>
                          <span>Publications</span>
                        </div>

                        <div>
                          <strong>{researcher.projects}</strong>
                          <span>Projects</span>
                        </div>
                      </div>

                      <div className="researcher-card-footer">
                        <span
                          className={`researcher-availability ${
                            researcher.availability ===
                            'Open to Collaboration'
                              ? 'available'
                              : 'unavailable'
                          }`}
                        >
                          <span className="researcher-availability-dot" />
                          {researcher.availability}
                        </span>

                        <button
                          type="button"
                          className="researcher-view-button"
                          onClick={() =>
                            navigate(
                              `/research/researchers/${researcher.id}`,
                            )
                          }
                        >
                          View Profile
                          <ArrowUpRight size={15} />
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="researchers-empty">
                <Users size={36} />

                <h3>No researchers found</h3>

                <p>
                  Try another search term or adjust your filters to
                  discover more researchers.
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

export default Researchers
