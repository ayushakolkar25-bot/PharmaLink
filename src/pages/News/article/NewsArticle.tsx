
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Clock3,
  Copy,
  Share2,
  CalendarDays,
  Newspaper,
  FlaskConical,
  BriefcaseBusiness,
  GraduationCap,
  Building2,
  ExternalLink,
  LoaderCircle,
  AlertCircle
} from 'lucide-react'

import Header from '../../../components/navigation/Header'
import {
  getNewsArticleById,
  getNewsArticles,
  getSavedArticleIds,
  saveNewsArticle,
  removeNewsBookmark,
  type NewsArticle as ServiceNewsArticle
} from '../Services/newsService'

import './NewsArticle.css'

const categoryIcons: Record<string, typeof Newspaper> = {
  Industry: Building2,
  Research: FlaskConical,
  Careers: BriefcaseBusiness,
  Education: GraduationCap,
  Regulatory: Newspaper
}

const categoryVisuals: Record<string, string> = {
  Industry: 'article-visual-industry',
  Research: 'article-visual-research',
  Careers: 'article-visual-careers',
  Education: 'article-visual-education',
  Regulatory: 'article-visual-regulatory'
}

function formatPublishedDate(date: string | null | undefined) {
  if (!date) return 'Date unavailable'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Date unavailable'
  }

  return parsedDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

function NewsArticle() {
  const { articleId } = useParams()
  const navigate = useNavigate()

  const [article, setArticle] = useState<ServiceNewsArticle | null>(null)
  const [relatedArticles, setRelatedArticles] = useState<ServiceNewsArticle[]>([])
  const [isSaved, setIsSaved] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [bookmarkLoading, setBookmarkLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const Icon = useMemo(
    () => categoryIcons[article?.category ?? ''] ?? Newspaper,
    [article?.category]
  )

  const visualClass =
    categoryVisuals[article?.category ?? ''] ?? 'article-visual-industry'

  const fetchArticle = useCallback(async () => {
    if (!articleId) {
      setError('The requested article could not be identified.')
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const [articleResult, savedIds] = await Promise.all([
        getNewsArticleById(articleId),
        getSavedArticleIds()
      ])

      if (!articleResult) {
        setArticle(null)
        setError('This article may have been removed or is no longer available.')
        return
      }

      setArticle(articleResult)
      setIsSaved(savedIds.includes(articleResult.id))

      const relatedResult = await getNewsArticles({
        category: articleResult.category,
        limit: 4,
        offset: 0
      })

      setRelatedArticles(
        relatedResult.articles
          .filter(item => item.id !== articleResult.id)
          .slice(0, 3)
      )
    } catch (err) {
      console.error('Unable to load news article:', err)
      setError('We could not load this article. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [articleId])

  useEffect(() => {
    void fetchArticle()
  }, [fetchArticle])

  const handleToggleBookmark = async () => {
    if (!article || bookmarkLoading) return

    setBookmarkLoading(true)

    try {
      if (isSaved) {
        await removeNewsBookmark(article.id)
        setIsSaved(false)
      } else {
        await saveNewsArticle(article.id)
        setIsSaved(true)
      }
    } catch (err) {
      console.error('Unable to update article bookmark:', err)
    } finally {
      setBookmarkLoading(false)
    }
  }

  const handleShare = async () => {
    const articleUrl = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({
          title: article?.title ?? 'PharmaLink News',
          url: articleUrl
        })
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          console.error('Unable to share article:', err)
        }
      }

      return
    }

    await handleCopyLink()
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Unable to copy article link:', err)
    }
  }

  if (isLoading) {
    return (
      <div className="pharmalink-news-article-page">
        <Header />

        <main className="news-article-not-found">
          <LoaderCircle size={38} className="news-article-loader" />
          <h1>Loading article</h1>
          <p>Please wait while we retrieve the news article.</p>
        </main>
      </div>
    )
  }

  if (!article || error) {
    return (
      <div className="pharmalink-news-article-page">
        <Header />

        <main className="news-article-not-found">
          <AlertCircle size={42} />

          <h1>{article ? 'Unable to load article' : 'Article not found'}</h1>

          <p>{error || 'This article is currently unavailable.'}</p>

          <button type="button" onClick={() => navigate('/news')}>
            <ArrowLeft size={16} />
            Back to PharmaLink News
          </button>
        </main>
      </div>
    )
  }

  const publishedDate = formatPublishedDate(article.published_at)
  const publisher = article.source_name || 'External publisher'
  const articleDescription = article.description || ''
  const articleContent = article.content || ''

  return (
    <div className="pharmalink-news-article-page">
      <Header />

      <main className="news-article-main">
        <div className="news-article-breadcrumb">
          <button type="button" onClick={() => navigate('/news')}>
            <ArrowLeft size={15} />
            PharmaLink News
          </button>

          <span>/</span>
          <span>{article.category}</span>
        </div>

        <div className="news-article-layout">
          <article className="news-article-body">
            <header className="news-article-header">
              <div className="news-article-category">
                <span>{article.category}</span>
                <span className="news-article-preview-badge">
                  NEWS
                </span>
              </div>

              <h1>{article.title}</h1>

              {articleDescription && (
                <p className="news-article-description">
                  {articleDescription}
                </p>
              )}

              <div className="news-article-author">
                <div className="news-article-author-logo">P</div>

                <div className="news-article-author-details">
                  <strong>{publisher}</strong>
                  <span>Original news publisher</span>
                </div>

                <div className="news-article-published">
                  <span>
                    <CalendarDays size={13} />
                    {publishedDate}
                  </span>

                  {article.read_time && (
                    <span>
                      <Clock3 size={13} />
                      {article.read_time} min read
                    </span>
                  )}
                </div>
              </div>
            </header>

            <div className={`news-article-cover ${visualClass}`}>
              {article.cover_image ? (
                <img
                  src={article.cover_image}
                  alt={article.title}
                  className="news-article-cover-image"
                />
              ) : (
                <div className="news-article-cover-content">
                  <span>PHARMALINK NEWS</span>
                  <Icon size={65} strokeWidth={1.1} />
                  <strong>{article.category}</strong>
                </div>
              )}

              <div className="news-article-cover-decoration" />
            </div>

            <div className="news-article-actions">
              <button
                type="button"
                className={isSaved ? 'saved' : ''}
                onClick={() => void handleToggleBookmark()}
                disabled={bookmarkLoading}
              >
                {bookmarkLoading ? (
                  <LoaderCircle size={17} />
                ) : (
                  <Bookmark
                    size={17}
                    fill={isSaved ? 'currentColor' : 'none'}
                  />
                )}

                {isSaved ? 'Saved' : 'Save article'}
              </button>

              <div className="news-article-share-actions">
                <button type="button" onClick={() => void handleShare()}>
                  <Share2 size={17} />
                  Share
                </button>

                <button type="button" onClick={() => void handleCopyLink()}>
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? 'Copied' : 'Copy link'}
                </button>
              </div>
            </div>

            <div className="news-article-content">
              <div className="news-article-content-label">
                ARTICLE SUMMARY
              </div>

              {articleDescription && <p>{articleDescription}</p>}

              {articleContent &&
                articleContent !== articleDescription && (
                  <p>{articleContent}</p>
                )}

              <div className="news-article-disclaimer">
                <strong>About this news article</strong>

                <p>
                  This article is provided through an external news publisher.
                  PharmaLink displays the available headline and summary for
                  informational purposes. The original publisher remains the
                  source of the complete report.
                </p>
              </div>

              {article.source_url && (
                <a
                  className="news-article-source-link"
                  href={article.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read the full article at {publisher}
                  <ExternalLink size={16} />
                </a>
              )}
            </div>

            <footer className="news-article-footer">
              <div>
                <span>News source</span>
                <strong>{publisher}</strong>
              </div>

              <button type="button" onClick={() => navigate('/news')}>
                More news
                <ArrowRight size={15} />
              </button>
            </footer>
          </article>

          <aside className="news-article-sidebar">
            <section className="news-article-sidebar-card">
              <div className="news-article-sidebar-heading">
                <Newspaper size={18} />
                <h3>About this article</h3>
              </div>

              <div className="news-article-sidebar-detail">
                <span>Category</span>
                <strong>{article.category}</strong>
              </div>

              <div className="news-article-sidebar-detail">
                <span>Publisher</span>
                <strong>{publisher}</strong>
              </div>

              <div className="news-article-sidebar-detail">
                <span>Published</span>
                <strong>{publishedDate}</strong>
              </div>

              <div className="news-article-sidebar-detail">
                <span>Content status</span>
                <strong className="news-preview-status">External news</strong>
              </div>
            </section>

            <section className="news-article-sidebar-card">
              <div className="news-article-sidebar-heading">
                <Bookmark size={18} />
                <h3>Your reading list</h3>
              </div>

              <p>
                {isSaved
                  ? 'This article is saved to your reading list.'
                  : 'Save this article to revisit it later.'}
              </p>

              <button
                type="button"
                className="news-sidebar-save-button"
                onClick={() => void handleToggleBookmark()}
                disabled={bookmarkLoading}
              >
                <Bookmark size={15} />
                {isSaved ? 'Remove bookmark' : 'Save this article'}
              </button>
            </section>

            <section className="news-article-sidebar-card news-related-card">
              <div className="news-article-sidebar-heading">
                <ArrowRight size={18} />
                <h3>Related articles</h3>
              </div>

              {relatedArticles.length > 0 ? (
                relatedArticles.map(related => (
                  <button
                    type="button"
                    className="news-related-item"
                    key={related.id}
                    onClick={() => navigate(`/news/${related.id}`)}
                  >
                    <span>{related.category}</span>
                    <strong>{related.title}</strong>

                    <small>
                      Read article
                      <ArrowRight size={12} />
                    </small>
                  </button>
                ))
              ) : (
                <p>No related articles available at the moment.</p>
              )}
            </section>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default NewsArticle
