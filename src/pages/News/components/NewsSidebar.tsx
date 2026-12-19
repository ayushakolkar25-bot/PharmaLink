
import {
  TrendingUp,
  Newspaper,
  Bookmark,
  ChevronRight,
  CalendarDays
} from 'lucide-react'

interface NewsSidebarProps {
  savedCount: number
  onTopicSelect: (topic: string) => void
}

const trendingTopics = [
  'Pharmaceutical research',
  'Clinical trials',
  'Pharmacy careers',
  'Drug development',
  'Healthcare technology'
]

function NewsSidebar({
  savedCount,
  onTopicSelect
}: NewsSidebarProps) {
  return (
    <aside className="news-sidebar">

      {/* TRENDING TOPICS */}

      <section className="news-sidebar-card">
        <div className="news-sidebar-heading">
          <TrendingUp size={18} />
          <h3>Trending topics</h3>
        </div>

        <div className="news-trending-list">
          {trendingTopics.map((topic, index) => (
            <button
              type="button"
              key={topic}
              className="news-trending-item"
              onClick={() => onTopicSelect(topic)}
            >
              <span className="news-trending-number">
                0{index + 1}
              </span>

              <span>{topic}</span>

              <ChevronRight size={15} />
            </button>
          ))}
        </div>
      </section>

      {/* ABOUT PHARMALINK NEWS */}

      <section className="news-sidebar-card news-about-card">
        <div className="news-sidebar-heading">
          <Newspaper size={18} />
          <h3>About PharmaLink News</h3>
        </div>

        <p>
          A dedicated space for pharmacy professionals
          to follow developments across healthcare,
          research, education and the pharmaceutical
          industry.
        </p>

        <div className="news-about-footer">
          <span>Knowledge. Awareness. Growth.</span>
        </div>
      </section>

      {/* READING LIST */}

      <section className="news-sidebar-card">
        <div className="news-sidebar-heading">
          <Bookmark size={18} />
          <h3>Your reading list</h3>
        </div>

        <p>
          {savedCount === 0
            ? 'Save articles to build your personal reading list.'
            : `${savedCount} article(s) saved in this session.`}
        </p>

        <div className="news-reading-list-action">
          <span>{savedCount} saved</span>
        </div>
      </section>

      {/* EDITORIAL NOTE */}

      <div className="news-editorial-note">
        <CalendarDays size={17} />

        <p>
          News content will be sourced from verified
          publishers and attributed to its original
          source.
        </p>
      </div>

    </aside>
  )
}

export default NewsSidebar
