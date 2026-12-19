
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  GraduationCap,
  Share2,
  Tag,
  UserRound,
} from 'lucide-react'

import Header from '../../../components/navigation/Header'
import Sidebar from '../../../components/navigation/Sidebar'

import './PublicationDetails.css'

type PublicationDetailsData = {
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
  volume?: string
  issue?: string
  pages?: string
  institution?: string
  researchArea?: string
}

const publicationDetails: PublicationDetailsData[] = [
  {
    id: 1,
    title: 'Advances in Targeted Drug Delivery Systems',
    abstract:
      'Targeted drug delivery systems have become an important area of pharmaceutical research. These systems aim to deliver therapeutic agents to specific tissues, organs, or cells while minimizing exposure to healthy tissues. This review explores recent developments in nanocarriers, liposomes, polymeric nanoparticles, and other advanced drug delivery approaches. It also discusses formulation strategies, potential therapeutic applications, and the challenges associated with clinical translation.',
    category: 'Pharmaceutics',
    journal: 'International Journal of Pharmaceutical Sciences',
    authors: ['Dr. Ananya Sharma', 'R. Mehta'],
    publishedDate: 'October 2026',
    year: 2026,
    tags: [
      'Drug Delivery',
      'Nanotechnology',
      'Formulation',
      'Pharmaceutical Research',
    ],
    doi: '10.0000/example.001',
    volume: '12',
    issue: '4',
    pages: '120–135',
    institution: 'Department of Pharmaceutics',
    researchArea: 'Advanced Drug Delivery',
  },
  {
    id: 2,
    title: 'Recent Developments in Pharmacovigilance',
    abstract:
      'Pharmacovigilance plays a significant role in monitoring the safety of medicines throughout their lifecycle. This review examines developments in adverse drug reaction reporting, medicine safety monitoring, and digital pharmacovigilance systems. It highlights the importance of reporting suspected adverse drug reactions and discusses how emerging technologies can support the identification and assessment of medicine-related risks.',
    category: 'Pharmacology',
    journal: 'Journal of Clinical Pharmacy Research',
    authors: ['S. Verma', 'Dr. Rahul Kapoor'],
    publishedDate: 'September 2026',
    year: 2026,
    tags: [
      'Pharmacovigilance',
      'Drug Safety',
      'ADR',
      'Clinical Pharmacy',
    ],
    institution: 'Department of Pharmacology',
    researchArea: 'Medicine Safety',
  },
  {
    id: 3,
    title: 'Herbal Medicines: Formulation and Evaluation',
    abstract:
      'Herbal medicines continue to be an important subject of pharmaceutical investigation. This review explores formulation approaches, quality evaluation methods, and the pharmaceutical applications of plant-based preparations. It also considers the importance of standardization, quality control, and appropriate evaluation techniques when developing herbal dosage forms.',
    category: 'Pharmacognosy',
    journal: 'Asian Journal of Pharmaceutical Research',
    authors: ['P. Nair', 'A. Deshmukh'],
    publishedDate: 'August 2025',
    year: 2025,
    tags: [
      'Herbal Medicine',
      'Natural Products',
      'Pharmacognosy',
      'Evaluation',
    ],
    institution: 'Department of Pharmacognosy',
    researchArea: 'Herbal Formulations',
  },
  {
    id: 4,
    title: 'Analytical Methods in Pharmaceutical Quality Control',
    abstract:
      'Analytical methods are essential for evaluating the identity, strength, quality, and purity of pharmaceutical products. This review discusses analytical techniques used in pharmaceutical quality control, with emphasis on method validation, accuracy, precision, and regulatory considerations. It also highlights the role of reliable analytical procedures in maintaining consistent pharmaceutical product quality.',
    category: 'Pharmaceutical Chemistry',
    journal: 'Pharmaceutical Analysis Review',
    authors: ['M. Joshi', 'K. Patel'],
    publishedDate: 'June 2025',
    year: 2025,
    tags: [
      'Quality Control',
      'Analytical Chemistry',
      'Validation',
      'Pharmaceutical Analysis',
    ],
    institution: 'Department of Pharmaceutical Chemistry',
    researchArea: 'Pharmaceutical Analysis',
  },
]

function PublicationDetails() {
  const navigate = useNavigate()
  const { publicationId } = useParams()

  const publication = publicationDetails.find(
    (item) => item.id === Number(publicationId),
  )

  const [isSaved, setIsSaved] = useState(false)
  const [shareMessage, setShareMessage] = useState('')

  const handleShare = async () => {
    const shareUrl = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({
          title: publication?.title ?? 'PharmaLink Publication',
          url: shareUrl,
        })
      } catch (error) {
        if (error instanceof Error && error.name !== 'AbortError') {
          setShareMessage('Unable to share this publication.')
        }
      }

      return
    }

    try {
      await navigator.clipboard.writeText(shareUrl)
      setShareMessage('Publication link copied successfully.')
    } catch {
      setShareMessage('Unable to copy the publication link.')
    }
  }

  const handleCopyDoi = async () => {
    if (!publication?.doi) return

    try {
      await navigator.clipboard.writeText(publication.doi)
      setShareMessage('DOI copied successfully.')
    } catch {
      setShareMessage('Unable to copy the DOI.')
    }
  }

  if (!publication) {
    return (
      <div className="publication-details-page">
        <Header />

        <main className="publication-details-main">
          <div className="publication-details-not-found">
            <BookOpen size={42} />

            <h2>Publication Not Found</h2>

            <p>
              The publication you are looking for may have been removed
              or the link may be incorrect.
            </p>

            <button
              type="button"
              onClick={() => navigate('/research/publications')}
            >
              Back to Publications
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="publication-details-page">
      <Header />

      <main className="publication-details-main">
        <div className="publication-details-layout">
          <aside className="publication-details-left">
            <Sidebar />
          </aside>

          <section className="publication-details-content">
            <button
              type="button"
              className="publication-details-back"
              onClick={() => navigate('/research/publications')}
            >
              <ArrowLeft size={17} />
              Back to Publications
            </button>

            <div className="publication-details-header">
              <div className="publication-details-header-top">
                <span className="publication-details-category">
                  {publication.category}
                </span>

                <span className="publication-details-type">
                  <BookOpen size={14} />
                  Research Publication
                </span>
              </div>

              <h1>{publication.title}</h1>

              <p className="publication-details-journal">
                <FileText size={16} />
                {publication.journal}
              </p>

              <div className="publication-details-meta">
                <span>
                  <CalendarDays size={15} />
                  {publication.publishedDate}
                </span>

                <span>
                  <UserRound size={15} />
                  {publication.authors.length} Authors
                </span>

                <span>
                  <GraduationCap size={16} />
                  {publication.researchArea}
                </span>
              </div>

              <div className="publication-details-actions">
                <button
                  type="button"
                  className={`publication-details-save-button ${
                    isSaved ? 'saved' : ''
                  }`}
                  onClick={() => setIsSaved((previous) => !previous)}
                >
                  <Bookmark
                    size={17}
                    fill={isSaved ? 'currentColor' : 'none'}
                  />
                  {isSaved ? 'Saved' : 'Save Publication'}
                </button>

                <button
                  type="button"
                  className="publication-details-share-button"
                  onClick={handleShare}
                >
                  <Share2 size={17} />
                  Share
                </button>

                {publication.externalUrl && (
                  <a
                    href={publication.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="publication-details-external-button"
                  >
                    Open Original
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>

              {isSaved && (
                <div className="publication-details-saved-notice">
                  <CheckCircle2 size={17} />
                  This publication has been saved in your current session.
                </div>
              )}

              {shareMessage && (
                <div className="publication-details-message">
                  {shareMessage}
                </div>
              )}
            </div>

            <div className="publication-details-information">
              <div className="publication-details-information-item">
                <span>Publication Year</span>
                <strong>{publication.year}</strong>
              </div>

              <div className="publication-details-information-item">
                <span>Research Category</span>
                <strong>{publication.category}</strong>
              </div>

              <div className="publication-details-information-item">
                <span>Journal</span>
                <strong>{publication.journal}</strong>
              </div>
            </div>

            <section className="publication-details-section">
              <h2>
                <FileText size={19} />
                Abstract
              </h2>

              <p>{publication.abstract}</p>
            </section>

            <section className="publication-details-section">
              <h2>
                <UserRound size={19} />
                Authors
              </h2>

              <div className="publication-details-authors">
                {publication.authors.map((author, index) => (
                  <div
                    className="publication-details-author"
                    key={`${author}-${index}`}
                  >
                    <div className="publication-details-author-avatar">
                      {author
                        .split(' ')
                        .filter((part) => part.length > 0)
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join('')
                        .replace(/\./g, '')}
                    </div>

                    <div>
                      <strong>{author}</strong>
                      <span>
                        {index === 0 ? 'First Author' : 'Co-author'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="publication-details-section">
              <h2>
                <BookOpen size={19} />
                Journal Information
              </h2>

              <div className="publication-details-journal-grid">
                <div>
                  <span>Journal Name</span>
                  <strong>{publication.journal}</strong>
                </div>

                <div>
                  <span>Publication Date</span>
                  <strong>{publication.publishedDate}</strong>
                </div>

                <div>
                  <span>Volume</span>
                  <strong>{publication.volume || 'Not provided'}</strong>
                </div>

                <div>
                  <span>Issue</span>
                  <strong>{publication.issue || 'Not provided'}</strong>
                </div>

                <div>
                  <span>Pages</span>
                  <strong>{publication.pages || 'Not provided'}</strong>
                </div>

                <div>
                  <span>Institution / Department</span>
                  <strong>
                    {publication.institution || 'Not provided'}
                  </strong>
                </div>
              </div>
            </section>

            <section className="publication-details-section">
              <h2>
                <Tag size={19} />
                Research Keywords
              </h2>

              <div className="publication-details-tags">
                {publication.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </section>

            {publication.doi && (
              <section className="publication-details-section">
                <h2>
                  <ExternalLink size={19} />
                  Digital Object Identifier (DOI)
                </h2>

                <div className="publication-details-doi">
                  <span>{publication.doi}</span>

                  <button
                    type="button"
                    onClick={handleCopyDoi}
                    aria-label="Copy DOI"
                    title="Copy DOI"
                  >
                    <Copy size={16} />
                    Copy
                  </button>
                </div>

                <p className="publication-details-disclaimer">
                  DOI information is provided as entered in the publication
                  record. Verify its validity with the journal or DOI
                  registration service before citing this publication.
                </p>
              </section>
            )}

            <div className="publication-details-bottom">
              <div>
                <h3>Explore more pharmaceutical research</h3>
                <p>
                  Discover more publications and academic work across
                  pharmaceutical disciplines.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/research/publications')}
              >
                Browse Publications
                <ArrowLeft size={16} className="publication-details-forward-icon" />
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default PublicationDetails
