
import {
  Bookmark,
  BriefcaseBusiness,
  Clock3,
  FlaskConical,
  GraduationCap,
  Newspaper
} from 'lucide-react'

export interface NewsCardData {
  id: string
  category: string
  title: string
  description: string
  source: string
  readTime: string
  publishedAt?: string
  imageType: string
}

interface NewsCardProps {
  article: NewsCardData
  isSaved: boolean
  onOpen: (articleId: string) => void
  onToggleBookmark: (articleId: string) => void
}

function NewsCard({
  article,
  isSaved,
  onOpen,
  onToggleBookmark
}: NewsCardProps) {
  const getIcon = () => {
    switch (article.imageType) {
      case 'research':
        return <FlaskConical size={38} />

      case 'careers':
        return <BriefcaseBusiness size={38} />

      case 'education':
        return <GraduationCap size={38} />

      case 'regulatory':
        return <Newspaper size={38} />

      default:
        return <Newspaper size={38} />
    }
  }

  return (
    <article className="news-article-card">
      <button
        type="button"
        className={`news-article-visual news-visual-${article.imageType}`}
        onClick={() => onOpen(article.id)}
        aria-label={`Read ${article.title}`}
      >
        {getIcon()}
      </button>

      <div className="news-article-card-content">
        <div className="news-article-meta">
          <span className="news-category-tag">
            {article.category}
          </span>

          <span className="news-preview-label">
            PREVIEW
          </span>
        </div>

        <h3 onClick={() => onOpen(article.id)}>
          {article.title}
        </h3>

        <p>{article.description}</p>

        <div className="news-article-bottom">
          <div className="news-article-information">
            <span>{article.source}</span>

            <span>
              <Clock3 size={12} />
              {article.readTime}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`news-bookmark-button ${
          isSaved ? 'saved' : ''
        }`}
        onClick={() => onToggleBookmark(article.id)}
        aria-label={
          isSaved ? 'Remove bookmark' : 'Save article'
        }
        title={isSaved ? 'Remove bookmark' : 'Save article'}
      >
        <Bookmark
          size={19}
          fill={isSaved ? 'currentColor' : 'none'}
        />
      </button>
    </article>
  )
}

export default NewsCard
