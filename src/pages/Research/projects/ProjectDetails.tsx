
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  FlaskConical,
  GraduationCap,
  //Mail,
  //MapPin,
  BookOpen,
  Share2,
  Target,
  Users,
} from 'lucide-react'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import './ProjectDetails.css'

type ProjectStatus =
  | 'Open for Collaboration'
  | 'Ongoing'
  | 'Completed'

interface ProjectDetailsData {
  id: number
  title: string
  description: string
  abstract: string
  category: string
  projectType: string
  institution: string
  leadResearcher: string
  researcherRole: string
  collaborators: number
  requiredCollaborators: string
  status: ProjectStatus
  duration: string
  date: string
  objectives: string[]
  methodology: string
  tags: string[]
  contactEmail?: string
}

const projectDetails: ProjectDetailsData[] = [
  {
    id: 1,
    title: 'Development of Novel Herbal Formulations',
    description:
      'Exploring the development, preparation and evaluation of herbal formulations using selected medicinal plant extracts.',
    abstract:
      'This research project explores the development and evaluation of herbal pharmaceutical formulations using selected medicinal plant extracts. The study aims to investigate formulation approaches, evaluate relevant pharmaceutical properties and understand the potential applications of herbal ingredients in pharmaceutical development.',
    category: 'Pharmacognosy',
    projectType: 'Academic Research',
    institution: 'Academic Research',
    leadResearcher: 'Research Team',
    researcherRole: 'Project Lead',
    collaborators: 3,
    requiredCollaborators: '2',
    status: 'Open for Collaboration',
    duration: '6 months',
    date: 'Ongoing',
    objectives: [
      'Identify suitable medicinal plant materials for formulation development.',
      'Explore appropriate herbal extraction and formulation techniques.',
      'Evaluate relevant physical and pharmaceutical properties.',
      'Document findings and assess potential research applications.',
    ],
    methodology:
      'The proposed research involves literature review, selection of suitable plant materials, preparation of extracts, formulation development and evaluation of relevant pharmaceutical characteristics. The specific experimental procedures will depend on the approved research protocol.',
    tags: [
      'Herbal Research',
      'Formulation',
      'Medicinal Plants',
    ],
  },
  {
    id: 2,
    title: 'Targeted Drug Delivery Using Nanotechnology',
    description:
      'Investigating nanoparticle-based drug delivery approaches to improve drug targeting, bioavailability and therapeutic efficiency.',
    abstract:
      'This project investigates the potential application of nanotechnology in pharmaceutical drug delivery. It explores nanoparticle-based approaches and their possible role in improving targeted delivery, bioavailability and therapeutic performance.',
    category: 'Pharmaceutics',
    projectType: 'Experimental Research',
    institution: 'Academic Research',
    leadResearcher: 'Research Team',
    researcherRole: 'Project Lead',
    collaborators: 5,
    requiredCollaborators: '3',
    status: 'Ongoing',
    duration: '8 months',
    date: 'Ongoing',
    objectives: [
      'Review current nanoparticle-based drug delivery approaches.',
      'Explore suitable drug delivery carrier systems.',
      'Study formulation and evaluation parameters.',
      'Assess potential improvements in targeted drug delivery.',
    ],
    methodology:
      'The proposed approach includes a scientific literature review, selection of suitable nanocarrier systems, formulation planning and evaluation of relevant pharmaceutical parameters.',
    tags: [
      'Nanotechnology',
      'Drug Delivery',
      'Pharmaceutics',
    ],
  },
  {
    id: 3,
    title: 'Adverse Drug Reaction Monitoring',
    description:
      'A project focused on understanding adverse drug reactions and exploring methods to improve pharmacovigilance practices.',
    abstract:
      'This project focuses on adverse drug reaction monitoring and the importance of pharmacovigilance in improving medicine safety. It explores reporting practices, drug safety monitoring and methods for improving awareness of adverse drug reactions.',
    category: 'Pharmacovigilance',
    projectType: 'Academic Research',
    institution: 'Academic Research',
    leadResearcher: 'Research Team',
    researcherRole: 'Project Lead',
    collaborators: 2,
    requiredCollaborators: '2',
    status: 'Open for Collaboration',
    duration: '4 months',
    date: 'Recently started',
    objectives: [
      'Understand the importance of pharmacovigilance.',
      'Study adverse drug reaction reporting practices.',
      'Explore challenges in drug safety monitoring.',
      'Identify opportunities to improve ADR awareness.',
    ],
    methodology:
      'The proposed project includes a literature review, examination of pharmacovigilance practices and analysis of publicly available drug safety information.',
    tags: [
      'Drug Safety',
      'ADR',
      'Patient Safety',
    ],
  },
  {
    id: 4,
    title: 'Novel Analytical Methods for Drug Evaluation',
    description:
      'Studying analytical techniques for the identification, quantification and quality assessment of pharmaceutical compounds.',
    abstract:
      'This project explores analytical methods used in pharmaceutical evaluation, including approaches for identifying, quantifying and assessing the quality of pharmaceutical compounds.',
    category: 'Pharmaceutical Chemistry',
    projectType: 'Experimental Research',
    institution: 'Academic Research',
    leadResearcher: 'Research Team',
    researcherRole: 'Project Lead',
    collaborators: 4,
    requiredCollaborators: '4',
    status: 'Completed',
    duration: '5 months',
    date: 'Completed',
    objectives: [
      'Review analytical methods used in pharmaceutical evaluation.',
      'Understand relevant identification techniques.',
      'Explore quantitative analytical approaches.',
      'Document findings and evaluation parameters.',
    ],
    methodology:
      'The project involves reviewing established analytical techniques and studying their applications in pharmaceutical compound identification and evaluation.',
    tags: [
      'Analytical Chemistry',
      'Drug Analysis',
    ],
  },
]

function ProjectDetails() {
  const navigate = useNavigate()
  const { projectId } = useParams<{ projectId: string }>()

  const [isSaved, setIsSaved] = useState(false)
  const [interestSubmitted, setInterestSubmitted] =
    useState(false)

  const project = projectDetails.find(
    (item) => item.id === Number(projectId),
  )

  if (!project) {
    return (
      <div className="project-details-page">
        <Header />

        <main className="project-details-main">
          <div className="project-details-not-found">
            <FlaskConical size={38} />

            <h1>Project not found</h1>

            <p>
              This research project could not be found.
              It may have been removed or the link may be incorrect.
            </p>

            <button
              type="button"
              onClick={() => navigate('/research/projects')}
            >
              <ArrowLeft size={16} />
              Back to Projects
            </button>
          </div>
        </main>
      </div>
    )
  }

  const projectData = project
  const isOpen = projectData.status === 'Open for Collaboration'

  function handleInterest() {
    if (!isOpen || interestSubmitted) return

    // Temporary frontend interaction.
    // Collaboration requests will be connected to Supabase later.
    setInterestSubmitted(true)
  }

  async function handleShare() {
    const projectUrl = window.location.href

    try {
      if (navigator.share) {
        await navigator.share({
          title: projectData.title,
          text: projectData.description,
          url: projectUrl,
        })
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(projectUrl)
        alert('Project link copied to clipboard.')
      }
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        console.error('Unable to share project:', error)
      }
    }
  }

  return (
    <div className="project-details-page">
      <Header />

      <main className="project-details-main">
        <div className="project-details-layout">

          {/* LEFT SIDEBAR */}
          <aside className="project-details-left">
            <Sidebar />
          </aside>

          {/* MAIN CONTENT */}
          <section className="project-details-content">

            <button
              type="button"
              className="project-details-back"
              onClick={() => navigate('/research/projects')}
            >
              <ArrowLeft size={16} />
              Back to Projects
            </button>

            {/* PROJECT HEADER */}
            <section className="project-details-header">

              <div className="project-details-header-top">
                <span className="project-details-category">
                  <FlaskConical size={14} />
                  {project.category}
                </span>

                <span
                  className={`project-details-status ${
                    project.status === 'Open for Collaboration'
                      ? 'open'
                      : project.status === 'Completed'
                        ? 'completed'
                        : 'ongoing'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h1>{project.title}</h1>

              <p>{project.description}</p>

              <div className="project-details-header-meta">
                <span>
                  <GraduationCap size={15} />
                  {project.institution}
                </span>

                <span>
                  <Users size={15} />
                  {project.collaborators} collaborators
                </span>

                <span>
                  <CalendarDays size={15} />
                  {project.date}
                </span>
              </div>

              <div className="project-details-header-actions">
                {isOpen && (
                  <button
                    type="button"
                    className="project-details-interest-button"
                    onClick={handleInterest}
                    disabled={interestSubmitted}
                  >
                    {interestSubmitted ? (
                      <>
                        <CheckCircle2 size={17} />
                        Interest Expressed
                      </>
                    ) : (
                      <>
                        <Users size={17} />
                        Express Interest
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  className={`project-details-action-button ${
                    isSaved ? 'saved' : ''
                  }`}
                  onClick={() => setIsSaved((current) => !current)}
                  aria-pressed={isSaved}
                  title={isSaved ? 'Remove bookmark' : 'Save project'}
                >
                  <Bookmark
                    size={17}
                    fill={isSaved ? 'currentColor' : 'none'}
                  />
                  {isSaved ? 'Saved' : 'Save'}
                </button>

                <button
                  type="button"
                  className="project-details-action-button"
                  onClick={handleShare}
                >
                  <Share2 size={17} />
                  Share
                </button>
              </div>

              {interestSubmitted && (
                <div className="project-interest-notice">
                  <CheckCircle2 size={17} />

                  <p>
                    Your interest has been recorded in this
                    temporary session. No collaboration request
                    has been sent to the project owner yet.
                  </p>
                </div>
              )}

            </section>

            {/* PROJECT INFORMATION */}
            <section className="project-details-overview">

              <div className="project-details-section-heading">
                <FileText size={19} />
                <h2>Project Overview</h2>
              </div>

              <p>{project.abstract}</p>

              <div className="project-details-information-grid">

                <div className="project-details-information-item">
                  <span>Project Type</span>
                  <strong>{project.projectType}</strong>
                </div>

                <div className="project-details-information-item">
                  <span>Research Area</span>
                  <strong>{project.category}</strong>
                </div>

                <div className="project-details-information-item">
                  <span>Expected Duration</span>
                  <strong>{project.duration}</strong>
                </div>

                <div className="project-details-information-item">
                  <span>Institution</span>
                  <strong>{project.institution}</strong>
                </div>

              </div>
            </section>

            {/* OBJECTIVES */}
            <section className="project-details-section">

              <div className="project-details-section-heading">
                <Target size={19} />
                <h2>Research Objectives</h2>
              </div>

              <ul className="project-details-objectives">
                {project.objectives.map((objective, index) => (
                  <li key={index}>
                    <CheckCircle2 size={17} />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>

            </section>

            {/* METHODOLOGY */}
            <section className="project-details-section">

              <div className="project-details-section-heading">
                <BookOpen size={19} />
                <h2>Research Methodology</h2>
              </div>

              <p>{project.methodology}</p>

            </section>

            {/* KEYWORDS */}
            <section className="project-details-section">

              <div className="project-details-section-heading">
                <FlaskConical size={19} />
                <h2>Research Keywords</h2>
              </div>

              <div className="project-details-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

            </section>

            {/* COLLABORATION */}
            <section className="project-details-section">

              <div className="project-details-section-heading">
                <Users size={19} />
                <h2>Collaboration Information</h2>
              </div>

              <div className="project-details-collaboration-grid">

                <div>
                  <Users size={19} />
                  <span>Current Collaborators</span>
                  <strong>{project.collaborators}</strong>
                </div>

                <div>
                  <Target size={19} />
                  <span>Required Collaborators</span>
                  <strong>{project.requiredCollaborators}</strong>
                </div>

                <div>
                  <Clock size={19} />
                  <span>Project Duration</span>
                  <strong>{project.duration}</strong>
                </div>

              </div>

              {isOpen ? (
                <div className="project-details-open-notice">
                  <CheckCircle2 size={17} />
                  This project is currently open for collaboration.
                </div>
              ) : (
                <div className="project-details-closed-notice">
                  This project is not currently accepting collaborators.
                </div>
              )}

            </section>

            {/* PROJECT LEAD */}
            <section className="project-details-section">

              <div className="project-details-section-heading">
                <GraduationCap size={19} />
                <h2>Project Leadership</h2>
              </div>

              <div className="project-details-lead">
                <div className="project-details-lead-avatar">
                  {project.leadResearcher.charAt(0)}
                </div>

                <div>
                  <strong>{project.leadResearcher}</strong>
                  <span>{project.researcherRole}</span>
                  <span>{project.institution}</span>
                </div>
              </div>

            </section>

            {/* FOOTER ACTION */}
            {isOpen && (
              <div className="project-details-bottom-action">
                <div>
                  <h3>Interested in this research?</h3>
                  <p>
                    Express your interest in collaborating
                    with the project team.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleInterest}
                  disabled={interestSubmitted}
                >
                  {interestSubmitted
                    ? 'Interest Expressed'
                    : 'Express Interest'}

                  {interestSubmitted ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <ArrowRight size={16} />
                  )}
                </button>
              </div>
            )}

          </section>

        </div>
      </main>
    </div>
  )
}

export default ProjectDetails
