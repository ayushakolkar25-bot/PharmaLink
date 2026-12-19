
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  //Copy,
  //ExternalLink,
  FlaskConical,
  GraduationCap,
  MapPin,
  Share2,
  Users,
  UserRound,
  Mail,
  Award,
  Building2,
  Microscope,
} from 'lucide-react'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import './ResearcherProfile.css'

type ResearcherPublication = {
  id: number
  title: string
  journal: string
  year: number
  category: string
}

type ResearcherProject = {
  id: number
  title: string
  category: string
  status: string
  description: string
}

type ResearcherProfileData = {
  id: number
  name: string
  initials: string
  role: string
  designation: string
  institution: string
  location: string
  bio: string
  researchInterests: string[]
  publicationsCount: number
  projectsCount: number
  availability: 'Open to Collaboration' | 'Not Available'
  email?: string
  education: {
    degree: string
    institution: string
    year: string
  }[]
  experience: {
    designation: string
    institution: string
    duration: string
  }[]
  skills: string[]
  publications: ResearcherPublication[]
  projects: ResearcherProject[]
  achievements: string[]
}

const researcherProfiles: ResearcherProfileData[] = [
  {
    id: 1,
    name: 'Dr. Ananya Sharma',
    initials: 'AS',
    role: 'Faculty',
    designation: 'Associate Professor',
    institution: 'Institute of Pharmaceutical Sciences',
    location: 'Delhi, India',
    bio: 'Academic researcher interested in advanced drug delivery systems, pharmaceutical formulation development, and nanotechnology-based therapeutic approaches. Focused on contributing to pharmaceutical research through interdisciplinary collaboration and scientific investigation.',
    researchInterests: [
      'Pharmaceutics',
      'Drug Delivery',
      'Nanotechnology',
      'Novel Formulations',
    ],
    publicationsCount: 18,
    projectsCount: 4,
    availability: 'Open to Collaboration',
    email: 'ananya@example.com',
    education: [
      {
        degree: 'Ph.D. in Pharmaceutics',
        institution: 'Institute of Pharmaceutical Sciences',
        year: '2018',
      },
      {
        degree: 'M.Pharm in Pharmaceutics',
        institution: 'University of Pharmaceutical Sciences',
        year: '2013',
      },
      {
        degree: 'B.Pharm',
        institution: 'College of Pharmacy',
        year: '2011',
      },
    ],
    experience: [
      {
        designation: 'Associate Professor',
        institution: 'Institute of Pharmaceutical Sciences',
        duration: '2021 – Present',
      },
      {
        designation: 'Assistant Professor',
        institution: 'School of Pharmacy',
        duration: '2016 – 2021',
      },
    ],
    skills: [
      'Drug Delivery Systems',
      'Nanotechnology',
      'Formulation Development',
      'Research Methodology',
      'Scientific Writing',
      'Pharmaceutical Analysis',
    ],
    publications: [
      {
        id: 1,
        title: 'Advances in Targeted Drug Delivery Systems',
        journal: 'International Journal of Pharmaceutical Sciences',
        year: 2026,
        category: 'Pharmaceutics',
      },
      {
        id: 2,
        title: 'Novel Approaches in Nanocarrier Formulations',
        journal: 'Journal of Pharmaceutical Research',
        year: 2025,
        category: 'Drug Delivery',
      },
      {
        id: 3,
        title: 'Emerging Technologies in Pharmaceutical Formulation',
        journal: 'Pharmaceutical Sciences Review',
        year: 2024,
        category: 'Formulation',
      },
    ],
    projects: [
      {
        id: 1,
        title: 'Development of Targeted Drug Delivery Systems',
        category: 'Pharmaceutics',
        status: 'Ongoing',
        description:
          'Research focused on developing advanced drug delivery approaches for improved therapeutic targeting.',
      },
      {
        id: 2,
        title: 'Nanotechnology-Based Pharmaceutical Formulations',
        category: 'Nanotechnology',
        status: 'Open for Collaboration',
        description:
          'Exploring nanocarrier systems and their applications in pharmaceutical formulation development.',
      },
    ],
    achievements: [
      'Published research in pharmaceutical sciences',
      'Participated in interdisciplinary research initiatives',
      'Contributed to academic research and mentoring',
    ],
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    initials: 'RM',
    role: 'PhD Scholar',
    designation: 'Doctoral Research Scholar',
    institution: 'National Institute of Pharmaceutical Education',
    location: 'Mohali, India',
    bio: 'Research scholar working on pharmacological research, clinical evaluation, and medicine safety. Interested in collaborative projects involving clinical pharmacy and evidence-based medicine.',
    researchInterests: [
      'Pharmacology',
      'Clinical Research',
      'Drug Safety',
    ],
    publicationsCount: 7,
    projectsCount: 2,
    availability: 'Open to Collaboration',
    education: [
      {
        degree: 'M.Pharm in Pharmacology',
        institution: 'National Institute of Pharmaceutical Education',
        year: '2023',
      },
      {
        degree: 'B.Pharm',
        institution: 'College of Pharmacy',
        year: '2021',
      },
    ],
    experience: [
      {
        designation: 'Doctoral Research Scholar',
        institution: 'National Institute of Pharmaceutical Education',
        duration: '2023 – Present',
      },
    ],
    skills: [
      'Pharmacological Research',
      'Clinical Research',
      'Data Analysis',
      'Research Documentation',
    ],
    publications: [
      {
        id: 1,
        title: 'Recent Developments in Pharmacovigilance',
        journal: 'Journal of Clinical Pharmacy Research',
        year: 2026,
        category: 'Pharmacology',
      },
    ],
    projects: [
      {
        id: 1,
        title: 'Adverse Drug Reaction Monitoring',
        category: 'Pharmacovigilance',
        status: 'Ongoing',
        description:
          'A research initiative focused on medicine safety and adverse drug reaction monitoring.',
      },
    ],
    achievements: [
      'Doctoral research in pharmacology',
      'Contributed to clinical research activities',
    ],
  },
  {
    id: 3,
    name: 'Priya Nair',
    initials: 'PN',
    role: 'Research Professional',
    designation: 'Research Associate',
    institution: 'Centre for Herbal Research',
    location: 'Bengaluru, India',
    bio: 'Research professional focused on medicinal plants, herbal formulation development, and natural product evaluation. Interested in pharmaceutical applications of plant-derived compounds.',
    researchInterests: [
      'Pharmacognosy',
      'Herbal Medicine',
      'Natural Products',
    ],
    publicationsCount: 11,
    projectsCount: 3,
    availability: 'Open to Collaboration',
    education: [
      {
        degree: 'M.Pharm in Pharmacognosy',
        institution: 'University of Pharmaceutical Sciences',
        year: '2020',
      },
      {
        degree: 'B.Pharm',
        institution: 'College of Pharmacy',
        year: '2018',
      },
    ],
    experience: [
      {
        designation: 'Research Associate',
        institution: 'Centre for Herbal Research',
        duration: '2021 – Present',
      },
    ],
    skills: [
      'Pharmacognosy',
      'Herbal Formulation',
      'Phytochemical Screening',
      'Natural Product Research',
    ],
    publications: [
      {
        id: 1,
        title: 'Herbal Medicines: Formulation and Evaluation',
        journal: 'Asian Journal of Pharmaceutical Research',
        year: 2025,
        category: 'Pharmacognosy',
      },
    ],
    projects: [
      {
        id: 1,
        title: 'Development of Novel Herbal Formulations',
        category: 'Pharmacognosy',
        status: 'Open for Collaboration',
        description:
          'Research on developing and evaluating pharmaceutical formulations using selected medicinal plants.',
      },
    ],
    achievements: [
      'Research experience in herbal formulation development',
      'Contributed to natural product evaluation studies',
    ],
  },
  {
    id: 4,
    name: 'Aarav Deshmukh',
    initials: 'AD',
    role: 'Student',
    designation: 'M.Pharm Student',
    institution: 'College of Pharmaceutical Sciences',
    location: 'Pune, India',
    bio: 'Postgraduate pharmacy student interested in analytical method development and pharmaceutical quality assurance. Looking to participate in collaborative academic research.',
    researchInterests: [
      'Pharmaceutical Chemistry',
      'Analytical Methods',
      'Quality Control',
    ],
    publicationsCount: 2,
    projectsCount: 1,
    availability: 'Open to Collaboration',
    education: [
      {
        degree: 'M.Pharm',
        institution: 'College of Pharmaceutical Sciences',
        year: '2025 – Present',
      },
      {
        degree: 'B.Pharm',
        institution: 'University of Pune',
        year: '2025',
      },
    ],
    experience: [],
    skills: [
      'Analytical Chemistry',
      'Quality Control',
      'Laboratory Research',
      'Scientific Documentation',
    ],
    publications: [],
    projects: [
      {
        id: 1,
        title: 'Novel Analytical Methods for Drug Evaluation',
        category: 'Pharmaceutical Chemistry',
        status: 'Ongoing',
        description:
          'An academic project exploring analytical approaches for pharmaceutical evaluation.',
      },
    ],
    achievements: [
      'Participated in postgraduate research activities',
      'Interested in pharmaceutical analytical research',
    ],
  },
  {
    id: 5,
    name: 'Dr. Kavita Patel',
    initials: 'KP',
    role: 'Faculty',
    designation: 'Professor',
    institution: 'School of Pharmacy',
    location: 'Ahmedabad, India',
    bio: 'Professor and academic researcher working in pharmacology, toxicology, and adverse drug reaction monitoring. Interested in advancing medicine safety through academic research.',
    researchInterests: [
      'Pharmacology',
      'Toxicology',
      'Pharmacovigilance',
    ],
    publicationsCount: 26,
    projectsCount: 6,
    availability: 'Not Available',
    education: [
      {
        degree: 'Ph.D. in Pharmacology',
        institution: 'School of Pharmacy',
        year: '2012',
      },
      {
        degree: 'M.Pharm in Pharmacology',
        institution: 'University of Gujarat',
        year: '2007',
      },
    ],
    experience: [
      {
        designation: 'Professor',
        institution: 'School of Pharmacy',
        duration: '2018 – Present',
      },
    ],
    skills: [
      'Pharmacology',
      'Toxicology',
      'Pharmacovigilance',
      'Academic Research',
    ],
    publications: [
      {
        id: 1,
        title: 'Research Approaches in Pharmacovigilance',
        journal: 'Journal of Drug Safety',
        year: 2025,
        category: 'Pharmacovigilance',
      },
    ],
    projects: [
      {
        id: 1,
        title: 'Adverse Drug Reaction Monitoring',
        category: 'Pharmacovigilance',
        status: 'Completed',
        description:
          'An academic research initiative involving adverse drug reaction monitoring.',
      },
    ],
    achievements: [
      'Academic leadership in pharmacology',
      'Research contributions in medicine safety',
      'Mentoring pharmacy students and scholars',
    ],
  },
  {
    id: 6,
    name: 'Siddharth Joshi',
    initials: 'SJ',
    role: 'Student',
    designation: 'B.Pharm Student',
    institution: 'University of Pharmaceutical Sciences',
    location: 'Jaipur, India',
    bio: 'Undergraduate pharmacy student interested in pharmaceutical formulation, biotechnology, and collaborative research opportunities.',
    researchInterests: [
      'Pharmaceutics',
      'Drug Formulation',
      'Biotechnology',
    ],
    publicationsCount: 1,
    projectsCount: 2,
    availability: 'Open to Collaboration',
    education: [
      {
        degree: 'B.Pharm',
        institution: 'University of Pharmaceutical Sciences',
        year: '2023 – Present',
      },
    ],
    experience: [],
    skills: [
      'Pharmaceutical Formulation',
      'Biotechnology',
      'Research Fundamentals',
    ],
    publications: [],
    projects: [
      {
        id: 1,
        title: 'Pharmaceutical Formulation Research',
        category: 'Pharmaceutics',
        status: 'Ongoing',
        description:
          'An academic project focused on pharmaceutical formulation fundamentals.',
      },
    ],
    achievements: [
      'Participated in undergraduate research activities',
      'Interested in collaborative pharmaceutical projects',
    ],
  },
]

function ResearcherProfile() {
  const navigate = useNavigate()
  const { researcherId } = useParams()

  const researcher = researcherProfiles.find(
    (item) => item.id === Number(researcherId),
  )

  const [isSaved, setIsSaved] = useState(false)
  const [shareMessage, setShareMessage] = useState('')

  const handleShare = async () => {
    const shareUrl = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({
          title: researcher?.name ?? 'PharmaLink Researcher',
          url: shareUrl,
        })
      } catch (error) {
        if (error instanceof Error && error.name !== 'AbortError') {
          setShareMessage('Unable to share this profile.')
        }
      }

      return
    }

    try {
      await navigator.clipboard.writeText(shareUrl)
      setShareMessage('Profile link copied successfully.')
    } catch {
      setShareMessage('Unable to copy the profile link.')
    }
  }

  const handleContact = () => {
    if (researcher?.email) {
      window.location.href = `mailto:${researcher.email}`
    } else {
      setShareMessage('Contact information is not available.')
    }
  }

  if (!researcher) {
    return (
      <div className="researcher-profile-page">
        <Header />

        <main className="researcher-profile-main">
          <div className="researcher-profile-not-found">
            <Users size={42} />

            <h2>Researcher Not Found</h2>

            <p>
              This researcher profile may have been removed or the
              profile link may be incorrect.
            </p>

            <button
              type="button"
              onClick={() => navigate('/research/researchers')}
            >
              Back to Researchers
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="researcher-profile-page">
      <Header />

      <main className="researcher-profile-main">
        <div className="researcher-profile-layout">
          <aside className="researcher-profile-left">
            <Sidebar />
          </aside>

          <section className="researcher-profile-content">
            <button
              type="button"
              className="researcher-profile-back"
              onClick={() => navigate('/research/researchers')}
            >
              <ArrowLeft size={17} />
              Back to Researchers
            </button>

            {/* Profile header */}

            <div className="researcher-profile-header">
              <div className="researcher-profile-cover" />

              <div className="researcher-profile-header-content">
                <div className="researcher-profile-avatar">
                  {researcher.initials}
                </div>

                <div className="researcher-profile-header-main">
                  <div className="researcher-profile-identity">
                    <div>
                      <h1>{researcher.name}</h1>
                      <p>{researcher.designation}</p>
                    </div>

                    <span className="researcher-profile-role">
                      {researcher.role}
                    </span>
                  </div>

                  <div className="researcher-profile-meta">
                    <span>
                      <Building2 size={15} />
                      {researcher.institution}
                    </span>

                    <span>
                      <MapPin size={15} />
                      {researcher.location}
                    </span>
                  </div>

                  <div className="researcher-profile-actions">
                    <button
                      type="button"
                      className="researcher-profile-contact-button"
                      onClick={handleContact}
                    >
                      <Mail size={16} />
                      Contact Researcher
                    </button>

                    <button
                      type="button"
                      className={`researcher-profile-save-button ${
                        isSaved ? 'saved' : ''
                      }`}
                      onClick={() => setIsSaved((previous) => !previous)}
                    >
                      <Bookmark
                        size={16}
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                      {isSaved ? 'Saved' : 'Save Profile'}
                    </button>

                    <button
                      type="button"
                      className="researcher-profile-share-button"
                      onClick={handleShare}
                      aria-label="Share researcher profile"
                    >
                      <Share2 size={16} />
                      Share
                    </button>
                  </div>

                  {isSaved && (
                    <div className="researcher-profile-saved-notice">
                      <CheckCircle2 size={16} />
                      This profile is saved in your current session.
                    </div>
                  )}

                  {shareMessage && (
                    <div className="researcher-profile-message">
                      {shareMessage}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Profile statistics */}

            <div className="researcher-profile-stats">
              <div>
                <BookOpen size={19} />
                <strong>{researcher.publicationsCount}</strong>
                <span>Publications</span>
              </div>

              <div>
                <FlaskConical size={19} />
                <strong>{researcher.projectsCount}</strong>
                <span>Research Projects</span>
              </div>

              <div>
                <GraduationCap size={19} />
                <strong>{researcher.education.length}</strong>
                <span>Qualifications</span>
              </div>

              <div>
                <Award size={19} />
                <strong>{researcher.achievements.length}</strong>
                <span>Achievements</span>
              </div>
            </div>

            {/* About */}

            <section className="researcher-profile-section">
              <h2>
                <UserRound size={19} />
                About
              </h2>

              <p className="researcher-profile-bio">
                {researcher.bio}
              </p>
            </section>

            {/* Research interests */}

            <section className="researcher-profile-section">
              <h2>
                <Microscope size={19} />
                Research Interests
              </h2>

              <div className="researcher-profile-tags">
                {researcher.researchInterests.map((interest) => (
                  <span key={interest}>{interest}</span>
                ))}
              </div>
            </section>

            {/* Education */}

            <section className="researcher-profile-section">
              <h2>
                <GraduationCap size={19} />
                Education
              </h2>

              {researcher.education.length > 0 ? (
                <div className="researcher-profile-timeline">
                  {researcher.education.map((education, index) => (
                    <div
                      className="researcher-profile-timeline-item"
                      key={`${education.degree}-${index}`}
                    >
                      <div className="researcher-profile-timeline-icon">
                        <GraduationCap size={17} />
                      </div>

                      <div>
                        <h3>{education.degree}</h3>
                        <p>{education.institution}</p>
                        <span>{education.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="researcher-profile-empty-text">
                  Education information has not been added.
                </p>
              )}
            </section>

            {/* Experience */}

            <section className="researcher-profile-section">
              <h2>
                <BriefcaseBusiness size={19} />
                Professional Experience
              </h2>

              {researcher.experience.length > 0 ? (
                <div className="researcher-profile-timeline">
                  {researcher.experience.map((experience, index) => (
                    <div
                      className="researcher-profile-timeline-item"
                      key={`${experience.designation}-${index}`}
                    >
                      <div className="researcher-profile-timeline-icon">
                        <BriefcaseBusiness size={17} />
                      </div>

                      <div>
                        <h3>{experience.designation}</h3>
                        <p>{experience.institution}</p>
                        <span>{experience.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="researcher-profile-empty-text">
                  No professional experience has been added yet.
                </p>
              )}
            </section>

            {/* Skills */}

            <section className="researcher-profile-section">
              <h2>
                <Award size={19} />
                Expertise and Skills
              </h2>

              <div className="researcher-profile-tags">
                {researcher.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </section>

            {/* Publications */}

            <section className="researcher-profile-section">
              <div className="researcher-profile-section-heading">
                <h2>
                  <BookOpen size={19} />
                  Publications
                </h2>

                <span>{researcher.publications.length} listed</span>
              </div>

              {researcher.publications.length > 0 ? (
                <div className="researcher-profile-publications">
                  {researcher.publications.map((publication) => (
                    <article
                      className="researcher-profile-publication"
                      key={publication.id}
                    >
                      <div className="researcher-profile-publication-icon">
                        <FileTextIcon />
                      </div>

                      <div className="researcher-profile-publication-info">
                        <h3>{publication.title}</h3>
                        <p>{publication.journal}</p>

                        <div>
                          <span>{publication.category}</span>
                          <span>
                            <CalendarDays size={13} />
                            {publication.year}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="researcher-profile-empty-text">
                  No publications have been added yet.
                </p>
              )}
            </section>

            {/* Projects */}

            <section className="researcher-profile-section">
              <div className="researcher-profile-section-heading">
                <h2>
                  <FlaskConical size={19} />
                  Research Projects
                </h2>

                <span>{researcher.projects.length} listed</span>
              </div>

              {researcher.projects.length > 0 ? (
                <div className="researcher-profile-projects">
                  {researcher.projects.map((project) => (
                    <article
                      className="researcher-profile-project"
                      key={project.id}
                    >
                      <div className="researcher-profile-project-top">
                        <span>{project.category}</span>
                        <span>{project.status}</span>
                      </div>

                      <h3>{project.title}</h3>

                      <p>{project.description}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="researcher-profile-empty-text">
                  No research projects have been added yet.
                </p>
              )}
            </section>

            {/* Achievements */}

            <section className="researcher-profile-section">
              <h2>
                <Award size={19} />
                Achievements
              </h2>

              <ul className="researcher-profile-achievements">
                {researcher.achievements.map((achievement) => (
                  <li key={achievement}>
                    <CheckCircle2 size={16} />
                    {achievement}
                  </li>
                ))}
              </ul>
            </section>

            {/* Collaboration */}

            <section className="researcher-profile-collaboration">
              <div className="researcher-profile-collaboration-icon">
                <Users size={23} />
              </div>

              <div className="researcher-profile-collaboration-content">
                <h3>Research Collaboration</h3>

                <p>
                  {researcher.availability === 'Open to Collaboration'
                    ? 'This researcher is currently open to research collaborations and academic discussions.'
                    : 'This researcher is currently not accepting new collaboration requests.'}
                </p>

                <span
                  className={`researcher-profile-availability ${
                    researcher.availability === 'Open to Collaboration'
                      ? 'available'
                      : 'unavailable'
                  }`}
                >
                  <span />
                  {researcher.availability}
                </span>
              </div>

              {researcher.availability === 'Open to Collaboration' && (
                <button
                  type="button"
                  onClick={handleContact}
                >
                  Contact
                </button>
              )}
            </section>

            <div className="researcher-profile-bottom">
              <button
                type="button"
                onClick={() => navigate('/research/researchers')}
              >
                <ArrowLeft size={16} />
                Explore Other Researchers
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

function FileTextIcon() {
  return <BookOpen size={19} />
}

export default ResearcherProfile
