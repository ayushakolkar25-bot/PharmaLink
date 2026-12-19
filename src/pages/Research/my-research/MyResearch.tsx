
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bookmark,
  BookOpen,
  FlaskConical,
  Users,
  Plus,
  Search,
  ArrowUpRight,
  CalendarDays,
  Building2,
  FolderOpen,
} from 'lucide-react'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import './MyResearch.css'

type ResearchTab =
  | 'All Research'
  | 'My Projects'
  | 'Publications'
  | 'Saved Items'
  | 'Collaborations'

type ResearchEntry = {
  id: number
  title: string
  description: string
  category: string
  type: 'Project' | 'Publication' | 'Collaboration'
  status: string
  institution: string
  date: string
}

const researchEntries: ResearchEntry[] = [
  {
    id: 1,
    title: 'Development of Novel Herbal Formulations',
    description:
      'Research focused on developing and evaluating herbal formulations using selected medicinal plants.',
    category: 'Pharmacognosy',
    type: 'Project',
    status: 'Open for Collaboration',
    institution: 'Centre for Herbal Research',
    date: 'November 2026',
  },
  {
    id: 2,
    title: 'Advances in Targeted Drug Delivery Systems',
    description:
      'An overview of emerging approaches in targeted drug delivery and their pharmaceutical applications.',
    category: 'Pharmaceutics',
    type: 'Publication',
    status: 'Published',
    institution: 'Pharmaceutical Research Journal',
    date: 'October 2026',
  },
  {
    id: 3,
    title: 'Adverse Drug Reaction Monitoring Study',
    description:
      'A collaborative study examining adverse drug reaction reporting and pharmacovigilance practices.',
    category: 'Pharmacovigilance',
    type: 'Collaboration',
    status: 'Ongoing',
    institution: 'Institute of Pharmaceutical Sciences',
    date: 'September 2026',
  },
]

const tabs: ResearchTab[] = [
  'All Research',
  'My Projects',
  'Publications',
  'Saved Items',
  'Collaborations',
]

function MyResearch() {
  const navigate = useNavigate()

  const [activeTab, setActiveTab] =
    useState<ResearchTab>('All Research')

  const [searchQuery, setSearchQuery] = useState('')

  const filteredEntries = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()

    return researchEntries.filter((entry) => {
      const matchesTab =
        activeTab === 'All Research' ||
        (activeTab === 'My Projects' && entry.type === 'Project') ||
        (activeTab === 'Publications' && entry.type === 'Publication') ||
        (activeTab === 'Collaborations' &&
          entry.type === 'Collaboration')

      const matchesSearch =
        !query ||
        entry.title.toLowerCase().includes(query) ||
        entry.description.toLowerCase().includes(query) ||
        entry.category.toLowerCase().includes(query) ||
        entry.institution.toLowerCase().includes(query)

      return matchesTab && matchesSearch
    })
  }, [activeTab, searchQuery])

  const projectCount = researchEntries.filter(
    (entry) => entry.type === 'Project',
  ).length

  const publicationCount = researchEntries.filter(
    (entry) => entry.type === 'Publication',
  ).length

  const collaborationCount = researchEntries.filter(
    (entry) => entry.type === 'Collaboration',
  ).length

  const getTypeIcon = (type: ResearchEntry['type']) => {
    switch (type) {
      case 'Project':
        return <FlaskConical size={16} />
      case 'Publication':
        return <BookOpen size={16} />
      case 'Collaboration':
        return <Users size={16} />
    }
  }

  const getStatusClass = (status: string) => {
    if (status === 'Published') return 'published'
    if (status === 'Ongoing') return 'ongoing'
    if (status === 'Open for Collaboration') return 'open'

    return ''
  }

  const handleCreateProject = () => {
    navigate('/research/create-project')
  }

  const handleViewEntry = (entry: ResearchEntry) => {
    if (entry.type === 'Project') {
      navigate(`/research/projects/${entry.id}`)
    } else if (entry.type === 'Publication') {
      navigate(`/research/publications/${entry.id}`)
    } else {
      navigate(`/research/collaborations/${entry.id}`)
    }
  }

  return (
    <div className="my-research-page">
      <Header />

      <main className="my-research-main">
        <div className="my-research-layout">
          <aside className="my-research-left">
            <Sidebar />
          </aside>

          <section className="my-research-content">
            {/* Page Heading */}
            <div className="my-research-heading">
              <div>
                <span className="my-research-eyebrow">
                  YOUR RESEARCH WORKSPACE
                </span>

                <h1>My Research</h1>

                <p>
                  Manage your research projects, publications,
                  collaborations, and saved academic resources.
                </p>
              </div>

              <button
                type="button"
                className="my-research-create-button"
                onClick={handleCreateProject}
              >
                <Plus size={17} />
                Create Project
              </button>
            </div>

            {/* Statistics */}
            <div className="my-research-stats">
              <div className="my-research-stat-card">
                <div className="my-research-stat-icon projects">
                  <FlaskConical size={19} />
                </div>

                <div>
                  <span>My Projects</span>
                  <strong>{projectCount}</strong>
                </div>
              </div>

              <div className="my-research-stat-card">
                <div className="my-research-stat-icon publications">
                  <BookOpen size={19} />
                </div>

                <div>
                  <span>Publications</span>
                  <strong>{publicationCount}</strong>
                </div>
              </div>

              <div className="my-research-stat-card">
                <div className="my-research-stat-icon collaborations">
                  <Users size={19} />
                </div>

                <div>
                  <span>Collaborations</span>
                  <strong>{collaborationCount}</strong>
                </div>
              </div>

              <div className="my-research-stat-card">
                <div className="my-research-stat-icon saved">
                  <Bookmark size={19} />
                </div>

                <div>
                  <span>Saved Items</span>
                  <strong>0</strong>
                </div>
              </div>
            </div>

            {/* Research Tabs */}
            <div className="my-research-tabs-container">
              <div className="my-research-tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={
                      activeTab === tab ? 'active' : ''
                    }
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Search */}
            <div className="my-research-toolbar">
              <div className="my-research-search">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search your research..."
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                />
              </div>

              <span className="my-research-results-count">
                {filteredEntries.length} items
              </span>
            </div>

            {/* Research List */}
            <div className="my-research-list-heading">
              <div>
                <h2>
                  {activeTab === 'All Research'
                    ? 'Your Research Activity'
                    : activeTab}
                </h2>

                <p>
                  Keep track of your academic and research work.
                </p>
              </div>
            </div>

            {filteredEntries.length > 0 ? (
              <div className="my-research-list">
                {filteredEntries.map((entry) => (
                  <article
                    className="my-research-card"
                    key={entry.id}
                  >
                    <div className="my-research-card-top">
                      <span className="my-research-type">
                        {getTypeIcon(entry.type)}
                        {entry.type}
                      </span>

                      <span
                        className={`my-research-status ${getStatusClass(
                          entry.status,
                        )}`}
                      >
                        <span />
                        {entry.status}
                      </span>
                    </div>

                    <h3>{entry.title}</h3>

                    <p className="my-research-description">
                      {entry.description}
                    </p>

                    <div className="my-research-card-meta">
                      <span>
                        <FlaskConical size={14} />
                        {entry.category}
                      </span>

                      <span>
                        <Building2 size={14} />
                        {entry.institution}
                      </span>

                      <span>
                        <CalendarDays size={14} />
                        {entry.date}
                      </span>
                    </div>

                    <div className="my-research-card-footer">
                      <span className="my-research-card-id">
                        Research ID: {entry.id}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleViewEntry(entry)}
                      >
                        View Details
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="my-research-empty">
                <div className="my-research-empty-icon">
                  <FolderOpen size={32} />
                </div>

                <h3>
                  {activeTab === 'Saved Items'
                    ? 'No saved research yet'
                    : 'No research found'}
                </h3>

                <p>
                  {activeTab === 'Saved Items'
                    ? 'Save interesting projects and publications to access them here.'
                    : 'There is no matching research in this section. Try another search or explore research opportunities.'}
                </p>

                {activeTab === 'Saved Items' ? (
                  <button
                    type="button"
                    onClick={() => navigate('/research')}
                  >
                    Explore Research
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('')
                      setActiveTab('All Research')
                    }}
                  >
                    View All Research
                  </button>
                )}
              </div>
            )}

            {/* Explore Section */}
            <div className="my-research-explore">
              <div>
                <h3>Looking for your next research opportunity?</h3>
                <p>
                  Discover ongoing projects and connect with
                  researchers across the pharmaceutical community.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/research/collaborations')}
              >
                Explore Collaborations
                <ArrowUpRight size={16} />
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default MyResearch
