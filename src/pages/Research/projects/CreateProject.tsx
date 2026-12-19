
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  FlaskConical,
  Plus,
  X,
  FileText,
  Users,
  Target,
  BookOpen,
  Info,
} from 'lucide-react'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import './CreateProject.css'

const researchAreas = [
  'Pharmacology',
  'Pharmaceutics',
  'Pharmacognosy',
  'Pharmaceutical Chemistry',
  'Pharmacovigilance',
  'Clinical Research',
  'Biotechnology',
  'Regulatory Affairs',
  'Hospital Pharmacy',
  'Pharmaceutical Analysis',
  'Other',
]

const projectTypes = [
  'Academic Research',
  'Experimental Research',
  'Clinical Research',
  'Literature Review',
  'Case Study',
  'Industry Research',
  'Other',
]

function CreateProject() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    projectType: '',
    abstract: '',
    objectives: '',
    methodology: '',
    institution: '',
    duration: '',
    requiredCollaborators: '2',
    collaborationOpen: true,
    contactEmail: '',
  })

  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')

  const [errors, setErrors] = useState<string[]>([])

  const [submitted, setSubmitted] = useState(false)

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >,
  ) {
    const { name, value, type } = event.target

    const checked =
      type === 'checkbox' &&
      (event.target as HTMLInputElement).checked

    setFormData((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function addTag() {
    const newTag = tagInput.trim()

    if (
      !newTag ||
      tags.some(
        (tag) => tag.toLowerCase() === newTag.toLowerCase(),
      ) ||
      tags.length >= 8
    ) {
      return
    }

    setTags((current) => [...current, newTag])
    setTagInput('')
  }

  function removeTag(tagToRemove: string) {
    setTags((current) =>
      current.filter((tag) => tag !== tagToRemove),
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors: string[] = []

    if (!formData.title.trim()) {
      validationErrors.push('Project title is required.')
    }

    if (!formData.category) {
      validationErrors.push('Select a research area.')
    }

    if (!formData.projectType) {
      validationErrors.push('Select a project type.')
    }

    if (formData.abstract.trim().length < 50) {
      validationErrors.push(
        'The abstract must contain at least 50 characters.',
      )
    }

    if (!formData.objectives.trim()) {
      validationErrors.push('Research objectives are required.')
    }

    if (!formData.methodology.trim()) {
      validationErrors.push('Research methodology is required.')
    }

    if (
      formData.contactEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.contactEmail,
      )
    ) {
      validationErrors.push('Enter a valid contact email.')
    }

    setErrors(validationErrors)

    if (validationErrors.length > 0) {
      return
    }

    // Frontend validation only.
    // Supabase project creation will be connected later.
    setSubmitted(true)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  if (submitted) {
    return (
      <div className="create-project-page">
        <Header />

        <main className="create-project-main">
          <div className="create-project-success">
            <div className="create-project-success-icon">
              <FlaskConical size={30} />
            </div>

            <h1>Project details are ready</h1>

            <p>
              Your project information has passed the
              frontend validation. It has not been published
              or saved yet. Database integration is the
              next step.
            </p>

            <div className="create-project-success-details">
              <strong>{formData.title}</strong>
              <span>{formData.category}</span>
              <span>{formData.projectType}</span>
            </div>

            <div className="create-project-success-actions">
              <button
                type="button"
                className="create-project-secondary-button"
                onClick={() => setSubmitted(false)}
              >
                Edit Project
              </button>

              <button
                type="button"
                className="create-project-primary-button"
                onClick={() => navigate('/research/projects')}
              >
                Back to Projects
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="create-project-page">
      <Header />

      <main className="create-project-main">
        <div className="create-project-layout">

          {/* LEFT SIDEBAR */}
          <aside className="create-project-left">
            <Sidebar />
          </aside>

          {/* FORM CONTENT */}
          <section className="create-project-content">

            <button
              type="button"
              className="create-project-back"
              onClick={() => navigate('/research/projects')}
            >
              <ArrowLeft size={16} />
              Back to Projects
            </button>

            {/* INTRODUCTION */}
            <div className="create-project-heading">
              <span className="create-project-eyebrow">
                PHARMALINK RESEARCH
              </span>

              <h1>Create a Research Project</h1>

              <p>
                Share your research idea, define your objectives,
                and invite pharmacy professionals to collaborate
                on meaningful scientific work.
              </p>
            </div>

            <form
              className="create-project-form"
              onSubmit={handleSubmit}
            >

              {/* VALIDATION ERRORS */}
              {errors.length > 0 && (
                <div
                  className="create-project-errors"
                  role="alert"
                >
                  <strong>
                    Please review the following:
                  </strong>

                  <ul>
                    {errors.map((error) => (
                      <li key={error}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* BASIC INFORMATION */}
              <section className="create-project-section">
                <div className="create-project-section-heading">
                  <div className="create-project-section-icon">
                    <FileText size={19} />
                  </div>

                  <div>
                    <h2>Basic Information</h2>
                    <p>
                      Introduce your project and its research area.
                    </p>
                  </div>
                </div>

                <div className="create-project-field">
                  <label htmlFor="project-title">
                    Project Title <span>*</span>
                  </label>

                  <input
                    id="project-title"
                    name="title"
                    type="text"
                    placeholder="Enter your research project title"
                    value={formData.title}
                    onChange={handleChange}
                    maxLength={150}
                    required
                  />

                  <small>
                    Use a clear and descriptive academic title.
                  </small>
                </div>

                <div className="create-project-form-grid">
                  <div className="create-project-field">
                    <label htmlFor="project-category">
                      Research Area <span>*</span>
                    </label>

                    <select
                      id="project-category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select research area
                      </option>

                      {researchAreas.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="create-project-field">
                    <label htmlFor="project-type">
                      Project Type <span>*</span>
                    </label>

                    <select
                      id="project-type"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select project type
                      </option>

                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="create-project-field">
                  <label htmlFor="project-institution">
                    Institution / Organization
                  </label>

                  <input
                    id="project-institution"
                    name="institution"
                    type="text"
                    placeholder="Enter institution or organization"
                    value={formData.institution}
                    onChange={handleChange}
                    maxLength={150}
                  />
                </div>
              </section>

              {/* RESEARCH DETAILS */}
              <section className="create-project-section">
                <div className="create-project-section-heading">
                  <div className="create-project-section-icon">
                    <BookOpen size={19} />
                  </div>

                  <div>
                    <h2>Research Details</h2>
                    <p>
                      Explain what your research is about and
                      how you plan to conduct it.
                    </p>
                  </div>
                </div>

                <div className="create-project-field">
                  <label htmlFor="project-abstract">
                    Project Abstract <span>*</span>
                  </label>

                  <textarea
                    id="project-abstract"
                    name="abstract"
                    placeholder="Describe the background, purpose, scope and significance of your research..."
                    value={formData.abstract}
                    onChange={handleChange}
                    minLength={50}
                    maxLength={3000}
                    rows={6}
                    required
                  />

                  <small>
                    {formData.abstract.length}/3000 characters.
                    Minimum 50 characters.
                  </small>
                </div>

                <div className="create-project-field">
                  <label htmlFor="project-objectives">
                    Research Objectives <span>*</span>
                  </label>

                  <textarea
                    id="project-objectives"
                    name="objectives"
                    placeholder="Describe the primary and secondary objectives of your research..."
                    value={formData.objectives}
                    onChange={handleChange}
                    maxLength={3000}
                    rows={4}
                    required
                  />
                </div>

                <div className="create-project-field">
                  <label htmlFor="project-methodology">
                    Research Methodology <span>*</span>
                  </label>

                  <textarea
                    id="project-methodology"
                    name="methodology"
                    placeholder="Explain the research design, methods, materials, data collection and evaluation approach..."
                    value={formData.methodology}
                    onChange={handleChange}
                    maxLength={5000}
                    rows={5}
                    required
                  />
                </div>
              </section>

              {/* PROJECT TAGS */}
              <section className="create-project-section">
                <div className="create-project-section-heading">
                  <div className="create-project-section-icon">
                    <Target size={19} />
                  </div>

                  <div>
                    <h2>Research Keywords</h2>
                    <p>
                      Add keywords to help others discover your project.
                    </p>
                  </div>
                </div>

                <div className="create-project-tag-input">
                  <input
                    type="text"
                    placeholder="Add a research keyword"
                    value={tagInput}
                    onChange={(event) =>
                      setTagInput(event.target.value)
                    }
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        event.preventDefault()
                        addTag()
                      }
                    }}
                    maxLength={35}
                  />

                  <button
                    type="button"
                    onClick={addTag}
                    disabled={
                      !tagInput.trim() || tags.length >= 8
                    }
                  >
                    <Plus size={16} />
                    Add
                  </button>
                </div>

                <div className="create-project-tags">
                  {tags.map((tag) => (
                    <span key={tag}>
                      {tag}

                      <button
                        type="button"
                        aria-label={`Remove ${tag}`}
                        onClick={() => removeTag(tag)}
                      >
                        <X size={13} />
                      </button>
                    </span>
                  ))}
                </div>

                <small>
                  Add up to 8 relevant keywords.
                </small>
              </section>

              {/* COLLABORATION */}
              <section className="create-project-section">
                <div className="create-project-section-heading">
                  <div className="create-project-section-icon">
                    <Users size={19} />
                  </div>

                  <div>
                    <h2>Collaboration Settings</h2>
                    <p>
                      Define how other researchers can participate.
                    </p>
                  </div>
                </div>

                <div className="create-project-form-grid">
                  <div className="create-project-field">
                    <label htmlFor="project-duration">
                      Expected Duration
                    </label>

                    <input
                      id="project-duration"
                      name="duration"
                      type="text"
                      placeholder="e.g. 6 months"
                      value={formData.duration}
                      onChange={handleChange}
                      maxLength={50}
                    />
                  </div>

                  <div className="create-project-field">
                    <label htmlFor="project-collaborators">
                      Required Collaborators
                    </label>

                    <select
                      id="project-collaborators"
                      name="requiredCollaborators"
                      value={formData.requiredCollaborators}
                      onChange={handleChange}
                    >
                      <option value="1">1 collaborator</option>
                      <option value="2">2 collaborators</option>
                      <option value="3">3 collaborators</option>
                      <option value="4">4 collaborators</option>
                      <option value="5">5 collaborators</option>
                      <option value="6+">6 or more</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <label className="create-project-checkbox">
                  <input
                    type="checkbox"
                    name="collaborationOpen"
                    checked={formData.collaborationOpen}
                    onChange={handleChange}
                  />

                  <span>
                    <strong>Open for collaboration</strong>
                    <small>
                      Allow interested researchers to express
                      their interest in joining this project.
                    </small>
                  </span>
                </label>
              </section>

              {/* CONTACT INFORMATION */}
              <section className="create-project-section">
                <div className="create-project-section-heading">
                  <div className="create-project-section-icon">
                    <Info size={19} />
                  </div>

                  <div>
                    <h2>Contact Information</h2>
                    <p>
                      Provide an optional research contact email.
                    </p>
                  </div>
                </div>

                <div className="create-project-field">
                  <label htmlFor="project-email">
                    Contact Email
                  </label>

                  <input
                    id="project-email"
                    name="contactEmail"
                    type="email"
                    placeholder="research@example.com"
                    value={formData.contactEmail}
                    onChange={handleChange}
                  />

                  <small>
                    Avoid sharing personal contact information
                    unless necessary.
                  </small>
                </div>
              </section>

              {/* SUBMISSION INFORMATION */}
              <div className="create-project-notice">
                <Info size={17} />

                <p>
                  Project submissions may require academic,
                  institutional or ethical approval depending
                  on the nature of the research. Do not include
                  confidential patient information or identifiable
                  medical records.
                </p>
              </div>

              {/* ACTIONS */}
              <div className="create-project-actions">
                <button
                  type="button"
                  className="create-project-cancel"
                  onClick={() =>
                    navigate('/research/projects')
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="create-project-submit"
                >
                  <Plus size={17} />
                  Continue
                </button>
              </div>

            </form>
          </section>
        </div>
      </main>
    </div>
  )
}

export default CreateProject
