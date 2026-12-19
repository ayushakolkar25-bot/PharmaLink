
import {
  ArrowRight,
  Building2,
  Clock3
} from 'lucide-react'

export interface FeaturedArticleData {
  id: string
  category: string
  title: string
  description: string
  source: string
  readTime: string
}

interface FeaturedNewsProps {
  article: FeaturedArticleData
  onOpen: (articleId: string) => void
}

function FeaturedNews({
  article,
  onOpen
}: FeaturedNewsProps) {
  return (
    <section className="news-featured-section">
      <div className="news-section-heading">
        <div>
          <span className="news-section-overline">
            EDITOR'S PICK
          </span>
          <h2>Featured story</h2>
        </div>

        <span className="news-preview-label">
          PREVIEW
        </span>
      </div>

      <article className="news-featured-card">
        <div className="news-featured-visual news-visual-industry">
          <div className="news-visual-content">
            <span>PHARMALINK</span>

            <strong>
              The future
              <br />
              of pharmacy
            </strong>

            <small>HEALTHCARE · INDUSTRY</small>
          </div>

          <div className="news-featured-visual-icon">
            <Building2 size={66} strokeWidth={1} />
          </div>
        </div>

        <div className="news-featured-details">
          <div className="news-article-meta">
            <span className="news-category-tag">
              {article.category}
            </span>

            <span>Preview article</span>
          </div>

          <h3 onClick={() => onOpen(article.id)}>
            {article.title}
          </h3>

          <p>{article.description}</p>

          <div className="news-featured-footer">
            <div className="news-article-information">
              <span>{article.source}</span>

              <span>
                <Clock3 size={13} />
                {article.readTime}
              </span>
            </div>

            <button
              type="button"
              className="news-read-button"
              onClick={() => onOpen(article.id)}
            >
              Read story
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </article>
    </section>
  )
}

export default FeaturedNews
