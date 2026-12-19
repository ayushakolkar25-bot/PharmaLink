
import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowRight, LoaderCircle, Newspaper, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import Header from '../../components/navigation/Header'

import NewsHeader from './components/NewsHeader'
import NewsCategories, {
  type NewsCategory
} from './components/NewsCategories'
import FeaturedNews from './components/FeaturedNews'
import NewsCard, {
  type NewsCardData
} from './components/NewsCard'
import NewsSidebar from './components/NewsSidebar'

import {
  getNewsArticles,
  getFeaturedNews,
  getSavedArticleIds,
  toggleNewsBookmark,
  type NewsArticle as ServiceNewsArticle
} from './Services/newsService'

import './News.css'

// ==========================================
// NEWS PAGE
// ==========================================

function News() {
  const navigate = useNavigate()

  // ==========================================
  // STATE
  // ==========================================

  const [activeCategory, setActiveCategory] =
    useState<NewsCategory>('All')

  const [searchQuery, setSearchQuery] = useState('')

  const [articles, setArticles] =
    useState<ServiceNewsArticle[]>([])

  const [featuredArticle, setFeaturedArticle] =
    useState<ServiceNewsArticle | null>(null)

  const [savedArticles, setSavedArticles] =
    useState<string[]>([])

  const [isLoading, setIsLoading] = useState(true)

  const [error, setError] = useState<string | null>(null)

  const [bookmarkLoading, setBookmarkLoading] =
    useState<string[]>([])

  // ==========================================
  // FETCH NEWS
  // ==========================================

const fetchNews = useCallback(async () => {
  setIsLoading(true)
  setError(null)

  try {
    const [
      newsResult,
      featuredResult,
      savedIds
    ] = await Promise.all([
      getNewsArticles({
        category: activeCategory,
        search: searchQuery,
        limit: 30,
        offset: 0
      }),
      getFeaturedNews(),
      getSavedArticleIds()
    ])

    setArticles(newsResult.articles)
    setFeaturedArticle(featuredResult)
    setSavedArticles(savedIds)

  } catch (err) {
    console.error('Unable to load PharmaLink News:', err)

    setError(
      err instanceof Error
        ? err.message
        : 'Unable to load news articles. Please try again.'
    )
  } finally {
    setIsLoading(false)
  }
}, [activeCategory, searchQuery])

  useEffect(() => {
    void fetchNews()
  }, [fetchNews])

  // ==========================================
  // PREPARE ARTICLES
  // ==========================================

  const filteredArticles = useMemo(() => {
    return articles.map(article => ({
      id: article.id,
      category: article.category,
      title: article.title,
      description: article.description,
      source: article.source_name,
      readTime: `${article.read_time} min read`,
      publishedAt: article.published_at ?? '',
      imageType: article.category.toLowerCase()
    }))
  }, [articles])

  const featuredArticleData = useMemo(() => {
    if (!featuredArticle) return null

    return {
      id: featuredArticle.id,
      category: featuredArticle.category,
      title: featuredArticle.title,
      description: featuredArticle.description,
      source: featuredArticle.source_name,
      readTime: `${featuredArticle.read_time} min read`
    }
  }, [featuredArticle])

  const latestArticles = useMemo(() => {
    return filteredArticles.filter(article => {
      // Avoid showing the featured story twice.
      if (
        activeCategory === 'All' &&
        !searchQuery.trim() &&
        featuredArticle &&
        article.id === featuredArticle.id
      ) {
        return false
      }

      return true
    })
  }, [
    filteredArticles,
    activeCategory,
    searchQuery,
    featuredArticle
  ])

  // ==========================================
  // OPEN ARTICLE
  // ==========================================

  const openArticle = (articleId: string) => {
    navigate(`/news/${articleId}`)
  }

  // ==========================================
  // BOOKMARK ARTICLE
  // ==========================================

  const handleToggleBookmark = async (articleId: string) => {
    if (bookmarkLoading.includes(articleId)) return

    const currentlySaved = savedArticles.includes(articleId)

    setBookmarkLoading(previous => [
      ...previous,
      articleId
    ])

    try {
      const newSavedState = await toggleNewsBookmark(
        articleId,
        currentlySaved
      )

      setSavedArticles(previous =>
        newSavedState
          ? [...previous, articleId]
          : previous.filter(id => id !== articleId)
      )

      setArticles(previous =>
        previous.map(article =>
          article.id === articleId
            ? { ...article, is_saved: newSavedState }
            : article
        )
      )

      setFeaturedArticle(previous =>
        previous?.id === articleId
          ? { ...previous, is_saved: newSavedState }
          : previous
      )

    } catch (err) {
      console.error('Unable to update article bookmark:', err)

      window.alert(
        'Unable to update bookmark. Please try again.'
      )
    } finally {
      setBookmarkLoading(previous =>
        previous.filter(id => id !== articleId)
      )
    }
  }

  // ==========================================
  // TRENDING TOPICS
  // ==========================================

  const handleTopicSelect = (topic: string) => {
    setSearchQuery(topic)
    setActiveCategory('All')
  }

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="pharmalink-news-page">

      <Header />

      <main className="news-main">

        {/* PAGE HEADER AND SEARCH */}

        <NewsHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* CATEGORY NAVIGATION */}

        <NewsCategories
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* MAIN CONTENT */}

        <div className="news-content-layout">

          <div className="news-primary-content">

            {/* FEATURED ARTICLE */}

            {!isLoading &&
              !error &&
              activeCategory === 'All' &&
              !searchQuery.trim() &&
              featuredArticleData && (
                <FeaturedNews
                  article={featuredArticleData}
                  onOpen={openArticle}
                />
              )}

            {/* LATEST ARTICLES */}

            <section className="news-latest-section">

              <div className="news-section-heading">
                <div>
                  <span className="news-section-overline">
                    STAY INFORMED
                  </span>

                  <h2>
                    {activeCategory === 'All'
                      ? 'Latest news'
                      : `${activeCategory} news`}
                  </h2>
                </div>

                {!isLoading && !error && (
                  <span className="news-result-count">
                    {latestArticles.length} articles
                  </span>
                )}
              </div>

              {/* LOADING */}

              {isLoading && (
                <div className="news-loading-state">
                  <LoaderCircle
                    size={30}
                    className="news-loading-spinner"
                  />

                  <p>Loading PharmaLink News...</p>
                </div>
              )}

              {/* ERROR */}

              {!isLoading && error && (
                <div className="news-no-results">
                  <Newspaper size={32} />

                  <h3>Unable to load news</h3>

                  <p>{error}</p>

                  <button
                    type="button"
                    onClick={() => void fetchNews()}
                  >
                    <RefreshCw size={14} />
                    Try again
                  </button>
                </div>
              )}

              {/* ARTICLE LIST */}

              {!isLoading &&
                !error &&
                latestArticles.length > 0 && (
                  <div className="news-article-list">
                    {latestArticles.map(article => (
                      <NewsCard
                        key={article.id}
                        article={article as NewsCardData}
                        isSaved={savedArticles.includes(article.id)}
                        onOpen={openArticle}
                        onToggleBookmark={handleToggleBookmark}
                      />
                    ))}
                  </div>
                )}

              {/* EMPTY STATE */}

              {!isLoading &&
                !error &&
                latestArticles.length === 0 && (
                  <div className="news-no-results">
                    <Newspaper size={32} />

                    <h3>No articles found</h3>

                    <p>
                      There are currently no published articles
                      matching your search or selected category.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('')
                        setActiveCategory('All')
                      }}
                    >
                      Clear filters
                    </button>
                  </div>
                )}

            </section>
          </div>

          {/* RIGHT SIDEBAR */}

          <NewsSidebar
            savedCount={savedArticles.length}
            onTopicSelect={handleTopicSelect}
          />

        </div>

        {/* PAGE FOOTER */}

        <footer className="news-page-footer">
          <span>
            PharmaLink News · Knowledge for pharmacy professionals
          </span>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth'
              })
            }
          >
            Back to top
            <ArrowRight size={14} />
          </button>
        </footer>

      </main>
    </div>
  )
}

export default News
