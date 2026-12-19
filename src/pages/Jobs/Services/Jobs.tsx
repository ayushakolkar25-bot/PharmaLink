
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Clock3,
  MapPin,
  Search,
  SlidersHorizontal,
  Wallet,
  RefreshCw,
  AlertCircle,
  ArrowRight,
  Laptop,
  Bookmark
} from 'lucide-react'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import {
  getOpenJobs,
  type Job,
  type EmploymentType,
  type WorkplaceType
} from '../Services/jobServices'

import './Jobs.css'

type EmploymentFilter = 'all' | EmploymentType
type WorkplaceFilter = 'all' | WorkplaceType

function formatSalary(job: Job): string {
  const currency = job.salary_currency || 'INR'

  if (job.salary_min == null && job.salary_max == null) {
    return 'Not disclosed'
  }

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0
    }).format(amount)

  if (job.salary_min != null && job.salary_max != null) {
    return `${currency} ${formatAmount(job.salary_min)} – ${formatAmount(job.salary_max)}`
  }

  if (job.salary_min != null) {
    return `From ${currency} ${formatAmount(job.salary_min)}`
  }

  return `Up to ${currency} ${formatAmount(job.salary_max!)}`
}

function formatLabel(value: string): string {
  return value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(new Date(date))
}

function Jobs(){
  const navigate = useNavigate()

  const [jobs, setJobs] = useState<Job[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [employmentFilter, setEmploymentFilter] =
    useState<EmploymentFilter>('all')
  const [workplaceFilter, setWorkplaceFilter] =
    useState<WorkplaceFilter>('all')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const fetchJobs = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true)
    } else {
      setLoading(true)
    }

    setError(null)

    try {
      const data = await getOpenJobs()
      setJobs(data)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while loading jobs.'
      )
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    void fetchJobs()
  }, [])

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return jobs.filter((job) => {
      const matchesSearch =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.organization.toLowerCase().includes(query) ||
        (job.location || '').toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query)

      const matchesEmployment =
        employmentFilter === 'all' ||
        job.employment_type === employmentFilter

      const matchesWorkplace =
        workplaceFilter === 'all' ||
        job.workplace_type === workplaceFilter

      return (
        matchesSearch &&
        matchesEmployment &&
        matchesWorkplace
      )
    })
  }, [jobs, searchQuery, employmentFilter, workplaceFilter])

  const handleViewJob = (jobId: string) => {
    navigate(`/jobs/${jobId}`)
  }

  return (
    <div className="jobs-page">
      <Header />

      <div className="jobs-layout">
        <aside className="jobs-left-sidebar">
          <Sidebar />
        </aside>

        <main className="jobs-main">
          <section className="jobs-page-header">
            <div>
              <span className="jobs-eyebrow">
                PHARMALINK CAREER NETWORK
              </span>

              <h1>Find your next opportunity</h1>

              <p>
                Explore career opportunities across the pharmaceutical
                and healthcare industry.
              </p>
            </div>

            <div className="jobs-header-icon">
              <BriefcaseBusiness size={30} />
            </div>
          </section>

          <section className="jobs-search-panel">
            <div className="jobs-search-input-wrapper">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search job title, organization or location..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </div>

            <div className="jobs-filter-row">
              <div className="jobs-filter-control">
                <SlidersHorizontal size={16} />

                <select
                  value={employmentFilter}
                  onChange={(event) =>
                    setEmploymentFilter(
                      event.target.value as EmploymentFilter
                    )
                  }
                  aria-label="Filter by employment type"
                >
                  <option value="all">All employment types</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="internship">Internship</option>
                  <option value="contract">Contract</option>
                  <option value="freelance">Freelance</option>
                </select>
              </div>

              <div className="jobs-filter-control">
                <Laptop size={16} />

                <select
                  value={workplaceFilter}
                  onChange={(event) =>
                    setWorkplaceFilter(
                      event.target.value as WorkplaceFilter
                    )
                  }
                  aria-label="Filter by workplace type"
                >
                  <option value="all">All workplace types</option>
                  <option value="on-site">On-site</option>
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>

              <button
                type="button"
                className="jobs-refresh-button"
                onClick={() => void fetchJobs(true)}
                disabled={refreshing}
              >
                <RefreshCw
                  size={15}
                  className={refreshing ? 'jobs-spinning' : ''}
                />
                Refresh
              </button>
            </div>
          </section>

          <section className="jobs-results-section">
            <div className="jobs-results-header">
              <div>
                <h2>Explore opportunities</h2>
                <p>
                  {loading
                    ? 'Loading available positions...'
                    : `${filteredJobs.length} ${filteredJobs.length === 1 ? 'opportunity' : 'opportunities'} found`}
                </p>
              </div>
            </div>

            {loading && (
              <div className="jobs-state-card">
                <div className="jobs-loader" />
                <p>Finding opportunities for you...</p>
              </div>
            )}

            {!loading && error && (
              <div className="jobs-state-card jobs-error-state">
                <AlertCircle size={30} />
                <h3>Unable to load jobs</h3>
                <p>{error}</p>

                <button
                  type="button"
                  className="jobs-primary-button"
                  onClick={() => void fetchJobs()}
                >
                  Try again
                </button>
              </div>
            )}

            {!loading && !error && filteredJobs.length === 0 && (
              <div className="jobs-state-card jobs-empty-state">
                <div className="jobs-empty-icon">
                  <BriefcaseBusiness size={30} />
                </div>

                <h3>No opportunities found</h3>

                <p>
                  {jobs.length === 0
                    ? 'There are currently no open job listings. Please check again later.'
                    : 'Try changing your search or filters to find more opportunities.'}
                </p>

                {(searchQuery ||
                  employmentFilter !== 'all' ||
                  workplaceFilter !== 'all') && (
                  <button
                    type="button"
                    className="jobs-secondary-button"
                    onClick={() => {
                      setSearchQuery('')
                      setEmploymentFilter('all')
                      setWorkplaceFilter('all')
                    }}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}

            {!loading &&
              !error &&
              filteredJobs.length > 0 && (
                <div className="jobs-list">
                  {filteredJobs.map((job) => (
                    <article
                      className="job-card"
                      key={job.id}
                      onClick={() => handleViewJob(job.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                          handleViewJob(job.id)
                        }
                      }}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="job-card-top">
                        <div className="job-company-icon">
                          <Building2 size={23} />
                        </div>

                        <div className="job-card-heading">
                          <h3>{job.title}</h3>
                          <p>{job.organization}</p>
                        </div>

                        <span className="job-status-badge">
                          Open
                        </span>
                      </div>

                      <div className="job-card-tags">
                        <span>
                          {formatLabel(job.employment_type)}
                        </span>

                        <span>
                          {formatLabel(job.workplace_type)}
                        </span>

                        <span>
                          {formatLabel(job.experience_level)}
                        </span>
                      </div>

                      <p className="job-card-description">
                        {job.description.length > 220
                          ? `${job.description.slice(0, 220)}...`
                          : job.description}
                      </p>

                      <div className="job-card-meta">
                        {job.location && (
                          <span>
                            <MapPin size={15} />
                            {job.location}
                          </span>
                        )}

                        <span>
                          <Wallet size={15} />
                          {formatSalary(job)}
                        </span>

                        <span>
                          <Clock3 size={15} />
                          {formatLabel(job.experience_level)}
                        </span>
                      </div>

                      <div className="job-card-footer">
                        <span className="job-posted-date">
                          <CalendarDays size={14} />
                          Posted {formatDate(job.created_at)}
                        </span>

                        <button
                          type="button"
                          className="job-view-button"
                          onClick={(event) => {
                            event.stopPropagation()
                            handleViewJob(job.id)
                          }}
                        >
                          View details
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
          </section>
        </main>

        <aside className="jobs-right-sidebar">
          <div className="jobs-info-card">
            <div className="jobs-info-icon">
              <Bookmark size={19} />
            </div>

            <h3>Build your career</h3>

            <p>
              Keep your professional profile updated to help employers
              understand your skills and experience.
            </p>

            <button
              type="button"
              onClick={() => navigate('/profile')}
            >
              View my profile
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="jobs-info-card jobs-guidance-card">
            <h3>Looking for opportunities?</h3>

            <p>
              Explore internships, full-time positions and research
              opportunities in the pharmaceutical sector.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Jobs
