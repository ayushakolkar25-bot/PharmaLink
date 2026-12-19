
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bookmark,
  BookOpen,
  FlaskConical,
  Users,
} from 'lucide-react'

import Header from '../../components/navigation/Header'
import Sidebar from '../../components/navigation/Sidebar'

import ResearchHeader from './components/ResearchHeader'
import ResearchSidebar from './components/ResearchSidebar'
import ResearchFilters, {
  type ResearchFilterType,
} from './components/ResearchFilters'
import ResearchCard, {
  type ResearchItem,
} from './components/ResearchCard'
import ResearchEmptyState from './components/ResearchEmptyState'

import './Research.css'

const researchItems: ResearchItem[] = [
  {
    id: 1,
    title: 'Advances in Targeted Drug Delivery Systems',
    description:
      'An overview of emerging approaches in targeted drug delivery, pharmaceutical formulation and improving therapeutic efficiency.',
    category: 'Pharmaceutics',
    type: 'publication',
    source: 'external',
    authors: 'Research authors',
    institution: 'Journal publication',
    date: 'Recently published',
    tags: ['Drug Delivery', 'Nanotechnology'],
  },
  {
    id: 2,
    title: 'Development of Novel Herbal Formulations',
    description:
      'A research project exploring herbal formulation development and the evaluation of pharmaceutical properties.',
    category: 'Pharmacognosy',
    type: 'project',
    source: 'pharmalink',
    authors: 'Research project',
    institution: 'Academic research',
    date: 'Ongoing',
    tags: ['Herbal Research', 'Formulation'],
    status: 'Open for collaboration',
  },
  {
    id: 3,
    title: 'Recent Developments in Pharmacovigilance',
    description:
      'An exploration of modern drug safety monitoring, adverse drug reaction reporting and pharmaceutical safety practices.',
    category: 'Pharmacovigilance',
    type: 'publication',
    source: 'external',
    authors: 'Research authors',
    institution: 'Scientific publication',
    date: 'Recently published',
    tags: ['Drug Safety', 'Clinical Research'],
  },
]

function Research() {
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] =
    useState<ResearchFilterType>('For You')

  const [selectedArea, setSelectedArea] =
    useState('All research areas')

  const [savedItems, setSavedItems] = useState<number[]>([])
  const [showAllAreas, setShowAllAreas] = useState(false)

  const visibleResearch = useMemo(() => {
    let results = [...researchItems]

    if (activeFilter === 'Trending') {
      results = results.filter(
        (item) => item.type === 'publication',
      )
    }

    if (activeFilter === 'Recently Published') {
      results = results.filter(
        (item) => item.type === 'publication',
      )
    }

    if (activeFilter === 'Projects') {
      results = results.filter(
        (item) => item.type === 'project',
      )
    }

    if (selectedArea !== 'All research areas') {
      results = results.filter(
        (item) => item.category === selectedArea,
      )
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()

      results = results.filter((item) =>
        [
          item.title,
          item.description,
          item.category,
          item.institution,
          item.authors,
          ...item.tags,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query),
      )
    }

    return results
  }, [activeFilter, selectedArea, searchQuery])

  function toggleSave(id: number) {
    setSavedItems((current) =>
      current.includes(id)
        ? current.filter((itemId) => itemId !== id)
        : [...current, id],
    )
  }

  function clearFilters() {
    setSearchQuery('')
    setSelectedArea('All research areas')
    setActiveFilter('For You')
  }

  return (
    <div className="research-page">
      <Header />

      <main className="research-main">
        <div className="research-layout">

          {/* LEFT COLUMN */}
          <aside className="research-left-column">
            <Sidebar />

            <section className="research-personal-card">
              <div className="research-card-heading">
                <h3>Your Research</h3>
                <FlaskConical size={18} />
              </div>

              <p>
                Keep track of your saved publications and
                research interests.
              </p>

              <div className="research-opportunity">
                <div className="research-opportunity-icon">
                  <Bookmark size={18} />
                </div>

                <div>
                  <h4>Saved Research</h4>
                  <p>
                    {savedItems.length} saved item
                    {savedItems.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>

              <div className="research-opportunity">
                <div className="research-opportunity-icon">
                  <BookOpen size={18} />
                </div>

                <div>
                  <h4>My Projects</h4>
                  <p>Manage your research projects</p>
                </div>
              </div>
            </section>

            <section className="research-create-card">
              <div className="research-create-icon">
                <Users size={21} />
              </div>

              <h3>Collaborate with Researchers</h3>

              <p>
                Connect with pharmacy professionals and
                explore opportunities to work together.
              </p>

              <button
                type="button"
                className="research-widget-link"
                onClick={() => navigate('/research/researchers')}
              >
                Discover researchers
              </button>
            </section>
          </aside>

          {/* CENTER COLUMN */}
          <section className="research-center-column">

            <ResearchHeader
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onCreateProject={() =>
                navigate('/research/my-research')
              }
            />

            <ResearchFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />

            <div className="research-results">
              <div className="research-results-heading">
                <h2>Discover Research</h2>

                <span>
                  {visibleResearch.length} result
                  {visibleResearch.length !== 1 ? 's' : ''}
                </span>
              </div>

              {visibleResearch.length > 0 ? (
                visibleResearch.map((item) => (
                  <ResearchCard
                    key={item.id}
                    item={item}
                    isSaved={savedItems.includes(item.id)}
                    onSave={toggleSave}
                  />
                ))
              ) : (
                <ResearchEmptyState
                  searchQuery={searchQuery}
                  onClearFilters={clearFilters}
                />
              )}
            </div>
          </section>

          {/* RIGHT COLUMN */}
          <ResearchSidebar
            selectedArea={selectedArea}
            onAreaChange={setSelectedArea}
            showAllAreas={showAllAreas}
            onToggleShowAllAreas={() =>
              setShowAllAreas((current) => !current)
            }
          />

        </div>
      </main>
    </div>
  )
}

export default Research
