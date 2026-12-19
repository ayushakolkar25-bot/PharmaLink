
import { useMemo, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileText,
  FlaskConical,
  GraduationCap,
  Microscope,
  PlayCircle,
  Search,
  Sparkles,
  Stethoscope,
  Target,
} from 'lucide-react'

import Header from '../../components/navigation/Header'
import Sidebar from '../../components/navigation/Sidebar'
import './Learning.css'

type LearningCategory = 'All' | 'B.Pharm' | 'D.Pharm' | 'M.Pharm' | 'GPAT'
type ResourceType = 'Video lectures' | 'Study materials' | 'Practice questions'

interface LearningResource {
  id: string
  title: string
  subject: string
  category: Exclude<LearningCategory, 'All'>
  description: string
  level: string
  type: ResourceType
  query: string
  platform: 'youtube' | 'google'
  tag: string
  icon: typeof BookOpen
}

const categories: LearningCategory[] = [
  'All',
  'B.Pharm',
  'D.Pharm',
  'M.Pharm',
  'GPAT',
]

const resources: LearningResource[] = [
  {
    id: 'anatomy',
    title: 'Human Anatomy and Physiology',
    subject: 'Human body systems',
    category: 'B.Pharm',
    description: 'Build a strong foundation in the structure and functions of the human body.',
    level: 'Semester 1',
    type: 'Video lectures',
    query: 'B Pharmacy Human Anatomy and Physiology complete unit wise lectures',
    platform: 'youtube',
    tag: 'Core subject',
    icon: Stethoscope,
  },
  {
    id: 'chemistry',
    title: 'Pharmaceutical Chemistry',
    subject: 'Chemical sciences',
    category: 'B.Pharm',
    description: 'Understand pharmaceutical compounds, chemical properties and their applications.',
    level: 'Semester 1',
    type: 'Video lectures',
    query: 'B Pharmacy Pharmaceutical Chemistry lectures unit wise',
    platform: 'youtube',
    tag: 'Core subject',
    icon: FlaskConical,
  },
  {
    id: 'pharmacology',
    title: 'Pharmacology',
    subject: 'Drug action and therapy',
    category: 'B.Pharm',
    description: 'Learn mechanisms of action, pharmacological effects and therapeutic uses of drugs.',
    level: 'Semester 4',
    type: 'Video lectures',
    query: 'B Pharmacy Pharmacology complete lectures unit wise',
    platform: 'youtube',
    tag: 'High priority',
    icon: BookOpen,
  },
  {
    id: 'pharmaceutics',
    title: 'Pharmaceutics',
    subject: 'Formulation and drug delivery',
    category: 'D.Pharm',
    description: 'Explore dosage forms, formulation principles, manufacturing and drug delivery.',
    level: 'Year 1',
    type: 'Video lectures',
    query: 'D Pharmacy Pharmaceutics complete lectures',
    platform: 'youtube',
    tag: 'Core subject',
    icon: FlaskConical,
  },
  {
    id: 'pharmacognosy',
    title: 'Pharmacognosy',
    subject: 'Natural drugs',
    category: 'B.Pharm',
    description: 'Study crude drugs, medicinal plants, natural products and their identification.',
    level: 'Semester 3',
    type: 'Video lectures',
    query: 'B Pharmacy Pharmacognosy lectures unit wise',
    platform: 'youtube',
    tag: 'Core subject',
    icon: Microscope,
  },
  {
    id: 'advanced-pharmacology',
    title: 'Advanced Pharmacology',
    subject: 'Advanced drug research',
    category: 'M.Pharm',
    description: 'Explore advanced pharmacological concepts, research methods and drug evaluation.',
    level: 'Postgraduate',
    type: 'Video lectures',
    query: 'M Pharmacy Advanced Pharmacology lectures',
    platform: 'youtube',
    tag: 'Advanced',
    icon: BookOpen,
  },
  {
    id: 'gpat',
    title: 'GPAT Preparation',
    subject: 'Competitive examination',
    category: 'GPAT',
    description: 'Revise important concepts and practise subject-wise questions for GPAT.',
    level: 'Exam preparation',
    type: 'Practice questions',
    query: 'GPAT pharmacy subject wise preparation lectures practice questions',
    platform: 'youtube',
    tag: 'Exam focus',
    icon: Target,
  },
  {
    id: 'practical',
    title: 'Pharmaceutical Practical Skills',
    subject: 'Laboratory learning',
    category: 'B.Pharm',
    description: 'Understand common laboratory procedures, experiments and practical concepts.',
    level: 'Practical',
    type: 'Video lectures',
    query: 'B Pharmacy pharmaceutical practical experiments demonstrations',
    platform: 'youtube',
    tag: 'Practical',
    icon: Microscope,
  },
  {
    id: 'study-notes',
    title: 'Pharmacy Study Notes',
    subject: 'Subject-wise revision',
    category: 'B.Pharm',
    description: 'Find subject-wise notes, revision material and reference documents.',
    level: 'All semesters',
    type: 'Study materials',
    query: 'B Pharmacy subject wise notes study material',
    platform: 'google',
    tag: 'Study support',
    icon: FileText,
  },
  {
    id: 'question-bank',
    title: 'Pharmacy Question Banks',
    subject: 'Exam practice',
    category: 'D.Pharm',
    description: 'Find practice questions and previous examination papers for revision.',
    level: 'Exam preparation',
    type: 'Practice questions',
    query: 'D Pharmacy previous year question papers question bank',
    platform: 'google',
    tag: 'Exam focus',
    icon: Target,
  },
]

const learningTools = [
  {
    title: 'Video lectures',
    description: 'Find topic-wise explanations and full subject playlists.',
    detail: 'Watch and learn',
    icon: PlayCircle,
    query: 'B Pharmacy subject wise video lectures',
    platform: 'youtube' as const,
  },
  {
    title: 'Notes & reference material',
    description: 'Discover notes, textbooks, study guides and reference documents.',
    detail: 'Find study material',
    icon: FileText,
    query: 'pharmacy students subject wise notes PDF study material',
    platform: 'google' as const,
  },
  {
    title: 'Practicals & experiments',
    description: 'Explore laboratory demonstrations and practical walkthroughs.',
    detail: 'Explore practicals',
    icon: FlaskConical,
    query: 'B Pharmacy practical experiments laboratory demonstrations',
    platform: 'youtube' as const,
  },
  {
    title: 'Exam preparation',
    description: 'Prepare with revision sessions, previous papers and question practice.',
    detail: 'Prepare for exams',
    icon: Target,
    query: 'pharmacy previous year question papers GPAT practice questions',
    platform: 'google' as const,
  },
]

const subjects = [
  {
    name: 'Pharmacology',
    description: 'Drug actions and therapeutic uses',
    icon: BookOpen,
    query: 'pharmacology pharmacy topics',
  },
  {
    name: 'Pharmaceutics',
    description: 'Dosage forms and drug delivery',
    icon: FlaskConical,
    query: 'pharmaceutics pharmacy topics',
  },
  {
    name: 'Pharmaceutical Chemistry',
    description: 'Medicinal and pharmaceutical chemistry',
    icon: Microscope,
    query: 'pharmaceutical chemistry pharmacy topics',
  },
  {
    name: 'Pharmacognosy',
    description: 'Natural drugs and medicinal plants',
    icon: GraduationCap,
    query: 'pharmacognosy pharmacy topics',
  },
]

function Learning() {
  const [activeCategory, setActiveCategory] =
    useState<LearningCategory>('All')

  const [activeType, setActiveType] =
    useState<'All' | ResourceType>('All')

  const [searchQuery, setSearchQuery] = useState('')

  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return resources.filter((resource) => {
      const matchesCategory =
        activeCategory === 'All' ||
        resource.category === activeCategory

      const matchesType =
        activeType === 'All' ||
        resource.type === activeType

      const matchesSearch =
        !query ||
        resource.title.toLowerCase().includes(query) ||
        resource.subject.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query) ||
        resource.category.toLowerCase().includes(query)

      return matchesCategory && matchesType && matchesSearch
    })
  }, [activeCategory, activeType, searchQuery])

  const openResourceSearch = (
    query: string,
    platform: 'youtube' | 'google' = 'youtube',
  ) => {
    const baseUrl =
      platform === 'youtube'
        ? 'https://www.youtube.com/results?search_query='
        : 'https://www.google.com/search?q='

    window.open(
      `${baseUrl}${encodeURIComponent(query)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  const showAllResources = () => {
    setActiveCategory('All')
    setActiveType('All')
    setSearchQuery('')

    document
      .getElementById('learning-catalogue')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="learning-page">
      <Header />

      <main className="learning-main">
        <div className="learning-layout">

          {/* LEFT SIDEBAR */}

          <aside className="learning-left-column">
            <Sidebar />
          </aside>

          {/* MAIN CONTENT */}

          <section className="learning-center-column">

            {/* WELCOME */}

            <div className="learning-welcome">
              <div>
                <span className="learning-eyebrow">
                  PHARMALINK EDUCATION
                </span>

                <h1>Learning</h1>

                <p>
                  Your space to understand pharmacy, strengthen your
                  fundamentals and prepare for what comes next.
                </p>
              </div>

              <span className="learning-welcome-mark">
                <GraduationCap size={25} />
              </span>
            </div>

            {/* HERO */}

            <section className="learning-hero">
              <div className="learning-hero-content">
                <span className="learning-hero-label">
                  <Sparkles size={14} />
                  BUILT AROUND THE WAY YOU LEARN
                </span>

                <h2>
                  Make every concept
                  <br />
                  count.
                </h2>

                <p>
                  Explore pharmacy lectures, study resources and
                  practical knowledge—all organised to help you find
                  the right place to start.
                </p>

                <div className="learning-hero-actions">
                  <button
                    type="button"
                    className="learning-hero-button"
                    onClick={() =>
                      document
                        .getElementById('learning-catalogue')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    Explore learning resources
                    <ArrowRight size={16} />
                  </button>

                  <button
                    type="button"
                    className="learning-hero-link"
                    onClick={() =>
                      openResourceSearch(
                        'pharmacy concepts explained for students',
                      )
                    }
                  >
                    Explore concepts
                  </button>
                </div>
              </div>

              <div className="learning-hero-art" aria-hidden="true">
                <div className="learning-hero-orbit learning-orbit-one" />
                <div className="learning-hero-orbit learning-orbit-two" />

                <div className="learning-hero-art-icon">
                  <GraduationCap size={104} strokeWidth={1.15} />
                </div>

                <span className="learning-art-pill learning-art-pill-one">
                  <BookOpen size={15} /> Learn
                </span>

                <span className="learning-art-pill learning-art-pill-two">
                  <FlaskConical size={15} /> Practise
                </span>
              </div>
            </section>

            {/* SEARCH */}

            <section className="learning-search-section">
              <div className="learning-section-heading">
                <div>
                  <span className="learning-kicker">START HERE</span>
                  <h2>What do you want to learn?</h2>
                  <p>
                    Search by subject, topic, programme or area of pharmacy.
                  </p>
                </div>
              </div>

              <label className="learning-search">
                <Search size={19} />

                <input
                  type="search"
                  placeholder="Try pharmacology, drug action or pharmaceutics..."
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  aria-label="Search learning resources"
                />

                {searchQuery && (
                  <button
                    type="button"
                    className="learning-clear-search"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    Clear
                  </button>
                )}
              </label>
            </section>

            {/* LEARNING TOOLKIT */}

            <section className="learning-tools-section">
              <div className="learning-section-heading">
                <div>
                  <span className="learning-kicker">LEARNING TOOLKIT</span>
                  <h2>Choose how you want to learn</h2>
                </div>
              </div>

              <div className="learning-tools-grid">
                {learningTools.map((tool) => {
                  const Icon = tool.icon

                  return (
                    <button
                      type="button"
                      className="learning-tool-card"
                      key={tool.title}
                      onClick={() =>
                        openResourceSearch(tool.query, tool.platform)
                      }
                    >
                      <span className="learning-tool-icon">
                        <Icon size={21} />
                      </span>

                      <span className="learning-tool-copy">
                        <strong>{tool.title}</strong>
                        <small>{tool.description}</small>

                        <span className="learning-tool-action">
                          {tool.detail}
                          <ArrowRight size={13} />
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* PROGRAMMES */}

            <section
              className="learning-categories"
              id="learning-catalogue"
            >
              <div className="learning-section-heading">
                <div>
                  <span className="learning-kicker">YOUR PROGRAMME</span>
                  <h2>Browse by programme</h2>
                  <p>
                    Start with the course you are currently pursuing.
                  </p>
                </div>
              </div>

              <div
                className="learning-category-tabs"
                role="group"
                aria-label="Filter by programme"
              >
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={
                      activeCategory === category ? 'active' : ''
                    }
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={activeCategory === category}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </section>

            {/* RESOURCE CATALOGUE */}

            <section className="learning-resources">
              <div className="learning-section-heading learning-resources-heading">
                <div>
                  <span className="learning-kicker">DISCOVER & STUDY</span>

                  <h2>
                    {activeCategory === 'All'
                      ? 'Explore learning resources'
                      : `${activeCategory} resources`}
                  </h2>

                  <p>
                    Explore useful starting points from the wider
                    learning community.
                  </p>
                </div>

                <span className="learning-result-count">
                  {filteredResources.length} resources
                </span>
              </div>

              <div
                className="learning-type-tabs"
                role="group"
                aria-label="Filter by resource type"
              >
                {(
                  [
                    'All',
                    'Video lectures',
                    'Study materials',
                    'Practice questions',
                  ] as const
                ).map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={activeType === type ? 'active' : ''}
                    onClick={() => setActiveType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {filteredResources.length > 0 ? (
                <div className="learning-resource-grid">
                  {filteredResources.map((resource) => {
                    const Icon = resource.icon

                    return (
                      <article
                        className="learning-resource-card"
                        key={resource.id}
                      >
                        <div className="learning-resource-topline">
                          <span className="learning-resource-icon">
                            <Icon size={22} />
                          </span>

                          <span className="learning-resource-tag">
                            {resource.tag}
                          </span>
                        </div>

                        <span className="learning-resource-subject">
                          {resource.category}
                          <span>·</span>
                          {resource.subject}
                        </span>

                        <h3>{resource.title}</h3>

                        <p>{resource.description}</p>

                        <div className="learning-resource-meta">
                          <span>
                            <Clock3 size={13} />
                            {resource.level}
                          </span>

                          <span>
                            <PlayCircle size={13} />
                            {resource.type}
                          </span>
                        </div>

                        <button
                          type="button"
                          className="learning-resource-button"
                          onClick={() =>
                            openResourceSearch(
                              resource.query,
                              resource.platform,
                            )
                          }
                        >
                          Find learning resources
                          <ArrowRight size={15} />
                        </button>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <div className="learning-empty">
                  <Search size={28} />
                  <h3>No matching resources yet</h3>
                  <p>
                    Try another subject or clear the filters to explore
                    the full catalogue.
                  </p>

                  <button
                    type="button"
                    onClick={showAllResources}
                  >
                    Clear filters
                  </button>
                </div>
              )}

              <p className="learning-disclaimer">
                External search results are provided as discovery links.
                Check the source, syllabus relevance and accuracy of
                material before relying on it.
              </p>
            </section>

            {/* SUBJECT DISCOVERY */}

            <section className="learning-subject-section">
              <div className="learning-section-heading">
                <div>
                  <span className="learning-kicker">SUBJECT DISCOVERY</span>
                  <h2>Explore core pharmacy subjects</h2>
                  <p>
                    Jump into a subject and discover its key concepts.
                  </p>
                </div>
              </div>

              <div className="learning-subject-grid">
                {subjects.map((subject) => {
                  const Icon = subject.icon

                  return (
                    <button
                      type="button"
                      key={subject.name}
                      className="learning-subject-card"
                      onClick={() =>
                        openResourceSearch(subject.query)
                      }
                    >
                      <span className="learning-subject-icon">
                        <Icon size={21} />
                      </span>

                      <span className="learning-subject-copy">
                        <strong>{subject.name}</strong>
                        <small>{subject.description}</small>
                      </span>

                      <ChevronRight size={17} />
                    </button>
                  )
                })}
              </div>
            </section>

            {/* STUDY LIBRARY */}

            <section className="learning-materials-banner">
              <span className="learning-materials-icon">
                <Bookmark size={23} />
              </span>

              <div>
                <span className="learning-kicker">
                  COMING TO PHARMALINK
                </span>

                <h3>Your study library, in one place.</h3>

                <p>
                  Organised notes, verified references, question banks
                  and learning collections are part of the next stage.
                </p>
              </div>

              <span className="learning-materials-check">
                <CheckCircle2 size={22} />
              </span>
            </section>
          </section>

          {/* RIGHT SIDEBAR */}

          <aside className="learning-right-column">
            <section className="learning-side-card learning-side-intro">
              <span className="learning-kicker">
                LEARNING ON PHARMALINK
              </span>

              <h3>Make learning count.</h3>

              <p>
                A focused space for pharmacy students and professionals
                to discover useful learning resources.
              </p>

              <div className="learning-side-item">
                <BookOpen size={19} />
                <div>
                  <strong>Academic resources</strong>
                  <p>Explore subjects and course topics.</p>
                </div>
              </div>

              <div className="learning-side-item">
                <PlayCircle size={19} />
                <div>
                  <strong>Video lectures</strong>
                  <p>Find explanations from educators.</p>
                </div>
              </div>

              <div className="learning-side-item">
                <FileText size={19} />
                <div>
                  <strong>Study materials</strong>
                  <p>Discover notes and reference resources.</p>
                </div>
              </div>
            </section>

            <section className="learning-side-card learning-coming-soon">
              <span className="learning-kicker">THE ROAD AHEAD</span>

              <h3>More ways to learn.</h3>

              <ul>
                <li>
                  <CheckCircle2 size={15} />
                  PharmaLink original courses
                </li>
                <li>
                  <CheckCircle2 size={15} />
                  Expert-led classes
                </li>
                <li>
                  <CheckCircle2 size={15} />
                  Practice assessments
                </li>
                <li>
                  <CheckCircle2 size={15} />
                  Personal learning progress
                </li>
              </ul>
            </section>

            <section className="learning-side-footer">
              <span className="learning-side-footer-icon">
                <GraduationCap size={24} />
              </span>

              <h3>Built for pharmacy.</h3>

              <p>
                From foundational concepts to professional knowledge,
                keep growing with your community.
              </p>

              <button
                type="button"
                onClick={showAllResources}
              >
                Explore the catalogue
                <ArrowRight size={14} />
              </button>
            </section>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default Learning
