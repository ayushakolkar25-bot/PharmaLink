
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Laptop,
  LoaderCircle,
  MapPin,
  Send,
  Wallet,
  BriefcaseBusiness,
  GraduationCap,
  AlertCircle
} from 'lucide-react'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import {
  getJobById,
  applyForJob,
  getMyApplications, 
  type Job,
  type JobApplication
} from '../Services/jobServices'

import './JobDetails.css'

function formatLabel(value: string): string {
  return value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function formatSalary(job: Job): string {
  const currency = job.salary_currency || 'INR'

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0
    }).format(amount)

  if (job.salary_min == null && job.salary_max == null) {
    return 'Not disclosed'
  }

  if (job.salary_min != null && job.salary_max != null) {
    return `${currency} ${formatAmount(job.salary_min)} – ${formatAmount(job.salary_max)}`
  }

  if (job.salary_min != null) {
    return `From ${currency} ${formatAmount(job.salary_min)}`
  }

  return `Up to ${currency} ${formatAmount(job.salary_max!)}`
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(date))
}

function isDeadlinePassed(deadline: string | null): boolean {
  if (!deadline) return false
  return new Date(deadline).getTime() <= Date.now()
}

function JobDetails(){
  const { jobId } = useParams<{ jobId: string }>()
  const navigate = useNavigate()

  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [coverLetter, setCoverLetter] = useState('')
  const [resumeUrl, setResumeUrl] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [application, setApplication] =
    useState<JobApplication | null>(null)

  const [checkingApplication, setCheckingApplication] = useState(true)
  const [successMessage, setSuccessMessage] = useState('')
  const [applicationError, setApplicationError] = useState('')

  useEffect(() => {
    if (!jobId) {
      setError('Invalid job listing.')
      setLoading(false)
      setCheckingApplication(false)
      return
    }

    let active = true

    const loadJob = async () => {
      setLoading(true)
      setCheckingApplication(true)
      setError(null)

      try {
        const jobData = await getJobById(jobId)

        if (active) {
          setJob(jobData)
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load job details.'
          )
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }

      try {
        const applications = await getMyApplications()

        if (active) {
          const existingApplication = applications.find(
            (item) => item.job_id === jobId
          )

          setApplication(existingApplication ?? null)
        }
      } catch {
        // Application status is optional if the user is not signed in.
      } finally {
        if (active) {
          setCheckingApplication(false)
        }
      }
    }

    void loadJob()

    return () => {
      active = false
    }
  }, [jobId])

  const handleApply = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!job || !jobId) return

    setApplicationError('')
    setSuccessMessage('')

    if (job.status !== 'open') {
      setApplicationError('This job is no longer accepting applications.')
      return
    }

    if (isDeadlinePassed(job.application_deadline)) {
      setApplicationError('The application deadline has passed.')
      return
    }

    if (resumeUrl.trim()) {
      try {
        const parsedUrl = new URL(resumeUrl.trim())

        if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
          throw new Error('Invalid URL')
        }
      } catch {
        setApplicationError('Please enter a valid resume URL.')
        return
      }
    }

    setSubmitting(true)

    try {
      const submittedApplication = await applyForJob({
        job_id: jobId,
        resume_url: resumeUrl.trim() || null,
        cover_letter: coverLetter.trim()
      })

      setApplication(submittedApplication)
      setSuccessMessage('Your application has been submitted successfully.')
      setCoverLetter('')
      setResumeUrl('')
    } catch (err) {
      setApplicationError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your application.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="job-details-page">
        <Header />

        <div className="job-details-loading">
          <LoaderCircle size={34} className="job-details-spinner" />
          <p>Loading job details...</p>
        </div>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="job-details-page">
        <Header />

        <div className="job-details-error">
          <AlertCircle size={36} />

          <h2>Unable to display this job</h2>

          <p>{error || 'The requested job could not be found.'}</p>

          <button
            type="button"
            onClick={() => navigate('/jobs')}
          >
            <ArrowLeft size={16} />
            Back to jobs
          </button>
        </div>
      </div>
    )
  }

  const deadlinePassed = isDeadlinePassed(job.application_deadline)

  const canApply =
    job.status === 'open' &&
    !deadlinePassed &&
    !application &&
    !checkingApplication

  return (
    <div className="job-details-page">
      <Header />

      <div className="job-details-layout">
        <aside className="job-details-left-sidebar">
          <Sidebar />
        </aside>

        <main className="job-details-main">
          <button
            type="button"
            className="job-details-back"
            onClick={() => navigate('/jobs')}
          >
            <ArrowLeft size={17} />
            Back to opportunities
          </button>

          {/* JOB HEADER */}

          <section className="job-details-header-card">
            <div className="job-details-company-icon">
              <Building2 size={31} />
            </div>

            <div className="job-details-heading">
              <div className="job-details-status-row">
                <span className="job-details-category">
                  {formatLabel(job.employment_type)}
                </span>

                <span className={`job-details-status ${job.status}`}>
                  {formatLabel(job.status)}
                </span>
              </div>

              <h1>{job.title}</h1>

              <p className="job-details-organization">
                {job.organization}
              </p>

              <div className="job-details-meta">
                {job.location && (
                  <span>
                    <MapPin size={15} />
                    {job.location}
                  </span>
                )}

                <span>
                  <Laptop size={15} />
                  {formatLabel(job.workplace_type)}
                </span>

                <span>
                  <CalendarDays size={15} />
                  Posted {formatDate(job.created_at)}
                </span>
              </div>
            </div>
          </section>

          {/* JOB INFORMATION */}

          <section className="job-details-overview">
            <div className="job-overview-item">
              <Wallet size={19} />

              <div>
                <span>Salary</span>
                <strong>{formatSalary(job)}</strong>
              </div>
            </div>

            <div className="job-overview-item">
              <BriefcaseBusiness size={19} />

              <div>
                <span>Employment type</span>
                <strong>{formatLabel(job.employment_type)}</strong>
              </div>
            </div>

            <div className="job-overview-item">
              <GraduationCap size={19} />

              <div>
                <span>Experience level</span>
                <strong>{formatLabel(job.experience_level)}</strong>
              </div>
            </div>

            <div className="job-overview-item">
              <Clock3 size={19} />

              <div>
                <span>Application deadline</span>
                <strong>
                  {job.application_deadline
                    ? formatDate(job.application_deadline)
                    : 'Not specified'}
                </strong>
              </div>
            </div>
          </section>

          {/* DESCRIPTION */}

          <section className="job-details-content-card">
            <h2>About this opportunity</h2>

            <div className="job-description-text">
              {job.description}
            </div>
          </section>

          {/* REQUIREMENTS */}

          <section className="job-details-content-card">
            <h2>Requirements</h2>

            {job.requirements && job.requirements.length > 0 ? (
              <ul className="job-requirements-list">
                {job.requirements.map((item) => (
                  <li key={item.id}>
                    <CheckCircle2 size={17} />
                    <span>{item.requirement}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="job-details-muted">
                No specific requirements have been listed.
              </p>
            )}
          </section>

          {/* SKILLS */}

          <section className="job-details-content-card">
            <h2>Required skills</h2>

            {job.skills && job.skills.length > 0 ? (
              <div className="job-required-skills">
                {job.skills.map((item) => (
                  <span key={item.skill_id}>
                    {item.skill?.name || 'Skill'}
                  </span>
                ))}
              </div>
            ) : (
              <p className="job-details-muted">
                No specific skills have been listed.
              </p>
            )}
          </section>

          {/* APPLICATION SECTION */}

          <section className="job-application-card" id="apply">
            <div className="job-application-heading">
              <div>
                <span className="job-application-eyebrow">
                  TAKE THE NEXT STEP
                </span>

                <h2>Apply for this position</h2>

                <p>
                  Submit your application to express your interest in
                  this opportunity.
                </p>
              </div>

              <div className="job-application-icon">
                <FileText size={25} />
              </div>
            </div>

            {checkingApplication && (
              <div className="job-application-notice">
                <LoaderCircle size={17} className="job-details-spinner" />
                Checking your application status...
              </div>
            )}

            {application && (
              <div className="job-application-notice success">
                <CheckCircle2 size={19} />

                <div>
                  <strong>Application already submitted</strong>
                  <p>
                    Current status: {formatLabel(application.status)}
                  </p>
                </div>
              </div>
            )}

            {successMessage && (
              <div className="job-application-notice success">
                <CheckCircle2 size={19} />
                {successMessage}
              </div>
            )}

            {applicationError && (
              <div className="job-application-notice error">
                <AlertCircle size={18} />
                {applicationError}
              </div>
            )}

            {!application && job.status !== 'open' && (
              <div className="job-application-notice error">
                This job is currently not accepting applications.
              </div>
            )}

            {!application && deadlinePassed && job.status === 'open' && (
              <div className="job-application-notice error">
                The application deadline for this job has passed.
              </div>
            )}

            {canApply && (
              <form
                className="job-application-form"
                onSubmit={handleApply}
              >
                <div className="job-form-field">
                  <label htmlFor="resumeUrl">
                    Resume URL
                    <span className="job-field-optional">Optional</span>
                  </label>

                  <input
                    id="resumeUrl"
                    type="url"
                    placeholder="https://example.com/my-resume.pdf"
                    value={resumeUrl}
                    onChange={(event) => setResumeUrl(event.target.value)}
                  />

                  <small>
                    Provide a publicly accessible link to your resume.
                  </small>
                </div>

                <div className="job-form-field">
                  <label htmlFor="coverLetter">
                    Cover letter
                    <span className="job-field-optional">Optional</span>
                  </label>

                  <textarea
                    id="coverLetter"
                    rows={6}
                    placeholder="Introduce yourself and explain why you are interested in this position..."
                    value={coverLetter}
                    onChange={(event) => setCoverLetter(event.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="job-apply-button"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <LoaderCircle
                        size={17}
                        className="job-details-spinner"
                      />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit application
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}

            {!checkingApplication &&
              !application &&
              !canApply &&
              job.status === 'open' &&
              !deadlinePassed && (
                <p className="job-details-muted">
                  Sign in to your account to apply for this position.
                </p>
              )}
          </section>
        </main>

        {/* RIGHT SIDEBAR */}

        <aside className="job-details-right-sidebar">
          <div className="job-details-side-card">
            <h3>Application information</h3>

            <div className="job-side-info">
              <span>Position</span>
              <strong>{job.title}</strong>
            </div>

            <div className="job-side-info">
              <span>Organization</span>
              <strong>{job.organization}</strong>
            </div>

            <div className="job-side-info">
              <span>Workplace</span>
              <strong>{formatLabel(job.workplace_type)}</strong>
            </div>

            <div className="job-side-info">
              <span>Experience</span>
              <strong>{formatLabel(job.experience_level)}</strong>
            </div>

            <button
              type="button"
              className="job-side-apply-button"
              disabled={!canApply}
              onClick={() => {
                document.getElementById('apply')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                })
              }}
            >
              {application
                ? 'Already applied'
                : deadlinePassed || job.status !== 'open'
                  ? 'Applications closed'
                  : 'Apply now'}
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="job-details-side-card job-details-tip-card">
            <h3>Application tip</h3>

            <p>
              Keep your professional profile and resume updated.
              A clear cover letter can help communicate your interest
              and relevant experience.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default JobDetails
