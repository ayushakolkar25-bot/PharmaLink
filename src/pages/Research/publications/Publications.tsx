
import { useMemo, useState } from 'react'
import {
  Search,
  BookOpen,
  CalendarDays,
  Bookmark,
  ExternalLink,
  FileText,
  Filter,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import './Publications.css'

type Publication = {
  id: number
  title: string
  abstract: string
  category: string
  journal: string
  authors: string[]
  publishedDate: string
  year: number
  tags: string[]
  doi?: string
  externalUrl?: string
}

const publications: Publication[] = [
  {
    id: 1,
    title: 'Advances in Targeted Drug Delivery Systems',
    abstract:
      'An overview of recent developments in targeted drug delivery, including nanocarriers, liposomes, and advanced formulation strategies designed to improve therapeutic outcomes.',
    category: 'Pharmaceutics',
    journal: 'International Journal of Pharmaceutical Sciences',
    authors: ['Dr. Ananya Sharma', 'R. Mehta'],
    publishedDate: 'October 2026',
    year: 2026,
    tags: ['Drug Delivery', 'Nanotechnology', 'Formulation'],
    doi: '10.0000/example.001',
  },
  {
    id: 2,
    title: 'Recent Developments in Pharmacovigilance',
    abstract:
      'A review of modern pharmacovigilance practices, adverse drug reaction reporting systems, and the role of digital technologies in improving medicine safety.',
    category: 'Pharmacology',
    journal: 'Journal of Clinical Pharmacy Research',
    authors: ['S. Verma', 'Dr. Rahul Kapoor'],
    publishedDate: 'September 2026',
    year: 2026,
    tags: ['Pharmacovigilance', 'Drug Safety', 'ADR'],
  },
  {
    id: 3,
    title: 'Herbal Medicines: Formulation and Evaluation',
    abstract:
      'An exploration of herbal formulation techniques, quality evaluation methods, and the potential applications of plant-based pharmaceutical preparations.',
    category: 'Pharmacognosy',
    journal: 'Asian Journal of Pharmaceutical Research',
    authors: ['P. Nair', 'A. Deshmukh'],
    publishedDate: 'August 2025',
    year: 2025,
    tags: ['Herbal Medicine', 'Natural Products', 'Evaluation'],
  },
  {
    id: 4,
    title: 'Analytical Methods in Pharmaceutical Quality Control',
    abstract:
      'A study of analytical techniques used in pharmaceutical quality control, with emphasis on validation, accuracy, precision, and regulatory considerations.',
    category: 'Pharmaceutical Chemistry',
    journal: 'Pharmaceutical Analysis Review',
    authors: ['M. Joshi', 'K. Patel'],
    publishedDate: 'June 2025',
    year: 2025,
    tags: ['Quality Control', 'Analytical Chemistry', 'Validation'],
  },
]

const categories = [
  'All Categories',
  'Pharmaceutics',
  'Pharmacology',
  'Pharmacognosy',
  'Pharmaceutical Chemistry',
]

function Publications() {
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [selectedYear, setSelectedYear] = useState('All Years')
  const [savedPublications, setSavedPublications] = useState<number[]>([])

  const filteredPublications = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()

    return publications.filter((publication) => {
      const matchesSearch =
        !query ||
        publication.title.toLowerCase().includes(query) ||
        publication.abstract.toLowerCase().includes(query) ||
        publication.journal.toLowerCase().includes(query) ||
        publication.authors.some((author) =>
          author.toLowerCase().includes(query),
        ) ||
        publication.tags.some((tag) =>
          tag.toLowerCase().includes(query),
        )

      const matchesCategory =
        selectedCategory === 'All Categories' ||
        publication.category === selectedCategory

      const matchesYear =
        selectedYear === 'All Years' ||
        publication.year.toString() === selectedYear

      return matchesSearch && matchesCategory && matchesYear
    })
  }, [searchQuery, selectedCategory, selectedYear])

  const toggleSave = (id: number) => {
    setSavedPublications((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    )
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All Categories')
    setSelectedYear('All Years')
  }

  return (
    <div className="publications-page">
      <Header />

      <main className="publications-main">
        <div className="publications-layout">
          <aside className="publications-left">
            <Sidebar />
          </aside>

          <section className="publications-content">
            <div className="publications-heading">
              <div>
                <span className="publications-eyebrow">
                  PHARMALINK RESEARCH
                </span>

                <h1>Publications</h1>

                <p>
                  Explore pharmaceutical research papers, academic
                  publications, and scientific findings.
                </p>
              </div>

              <div className="publications-heading-icon">
                <BookOpen size={27} />
              </div>
            </div>

            <div className="publications-stats">
              <div className="publications-stat">
                <span>Total Publications</span>
                <strong>{publications.length}</strong>
              </div>

              <div className="publications-stat">
                <span>Available Years</span>
                <strong>
                  {new Set(publications.map((item) => item.year)).size}
                </strong>
              </div>

              <div className="publications-stat">
                <span>Saved by You</span>
                <strong>{savedPublications.length}</strong>
              </div>
            </div>

            <div className="publications-toolbar">
              <div className="publications-search">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search publications, authors, journals..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </div>

              <div className="publications-filter">
                <Filter size={16} />

                <select
                  value={selectedCategory}
                  onChange={(event) =>
                    setSelectedCategory(event.target.value)
                  }
                  aria-label="Filter by category"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <select
                className="publications-year-filter"
                value={selectedYear}
                onChange={(event) => setSelectedYear(event.target.value)}
                aria-label="Filter by publication year"
              >
                <option value="All Years">All Years</option>
                <option value="2026">2026</option>
                <option value="2025">2025</option>
              </select>
            </div>

            <div className="publications-results-heading">
              <div>
                <h2>Research Library</h2>
                <span>
                  {filteredPublications.length} publications found
                </span>
              </div>
            </div>

            {filteredPublications.length > 0 ? (
              <div className="publications-list">
                {filteredPublications.map((publication) => {
                  const isSaved = savedPublications.includes(publication.id)

                  return (
                    <article
                      className="publication-card"
                      key={publication.id}
                    >
                      <div className="publication-card-top">
                        <span className="publication-category">
                          {publication.category}
                        </span>

                        <button
                          type="button"
                          className={`publication-save-button ${
                            isSaved ? 'saved' : ''
                          }`}
                          onClick={() => toggleSave(publication.id)}
                          aria-label={
                            isSaved
                              ? 'Remove saved publication'
                              : 'Save publication'
                          }
                          title={isSaved ? 'Remove saved publication' : 'Save publication'}
                        >
                          <Bookmark
                            size={18}
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>

                      <h3>{publication.title}</h3>

                      <p className="publication-abstract">
                        {publication.abstract}
                      </p>

                      <div className="publication-journal">
                        <FileText size={15} />
                        <span>{publication.journal}</span>
                      </div>

                      <div className="publication-meta">
                        <span>
                          <CalendarDays size={14} />
                          {publication.publishedDate}
                        </span>

                        <span>
                          {publication.authors.join(', ')}
                        </span>
                      </div>

                      <div className="publication-tags">
                        {publication.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>

                      <div className="publication-card-footer">
                        <span className="publication-source">
                          PharmaLink Research Library
                        </span>

                        {publication.externalUrl ? (
                          <a
                            href={publication.externalUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="publication-view-button"
                          >
                            View Publication
                            <ExternalLink size={15} />
                          </a>
                        ) : (
                          <button
                            type="button"
                            className="publication-view-button"
                            onClick={() =>
                              navigate(
                                `/research/publications/${publication.id}`,
                              )
                            }
                          >
                            View Details
                            <ExternalLink size={15} />
                          </button>
                        )}
                      </div>
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="publications-empty">
                <BookOpen size={34} />

                <h3>No publications found</h3>

                <p>
                  Try changing your search query or selecting another
                  category.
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

export default Publications
