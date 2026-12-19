
import { supabase } from '../../../lib/supabase'

// ==========================================
// TYPES
// ==========================================

export type NewsCategory =
  | 'Industry'
  | 'Research'
  | 'Careers'
  | 'Education'
  | 'Regulatory'

export type GeographicScope =
  | 'global'
  | 'country'
  | 'state'
  | 'city'

export interface NewsArticle {
  id: string
  category: NewsCategory
  title: string
  description: string
  content: string
  cover_image: string | null
  source_name: string
  source_url: string | null
  source_country: string | null
  author_name: string | null
  read_time: number
  is_featured: boolean
  is_published: boolean
  published_at: string | null
  created_at: string
  updated_at: string

  // Geographic information
  geographic_scope?: GeographicScope
  country_code?: string | null
  state_name?: string | null
  city_name?: string | null
  location_tags?: string[]
}

export interface NewsBookmark {
  id: string
  user_id: string
  article_id: string
  created_at: string
}

export interface NewsArticleWithBookmark extends NewsArticle {
  is_saved: boolean
}

export interface NewsResult {
  articles: NewsArticleWithBookmark[]
  total: number
}

interface UserNewsLocation {
  city: string | null
  state: string | null
  country: string | null
  country_code: string | null
}

// ==========================================
// GET CURRENT USER
// ==========================================

const getCurrentUserId = async (): Promise<string> => {
  const {
    data: { user },
    error
  } = await supabase.auth.getUser()

  if (error) throw error

  if (!user) {
    throw new Error('You must be logged in to access PharmaLink News.')
  }

  return user.id
}

// ==========================================
// GET USER LOCATION
// ==========================================

export const getUserNewsLocation =
  async (): Promise<UserNewsLocation> => {
    const userId = await getCurrentUserId()

    const { data, error } = await supabase
      .from('profiles')
      .select('city, state, country, country_code')
      .eq('id', userId)
      .maybeSingle()

    if (error) throw error

    return {
      city: data?.city?.trim() || null,
      state: data?.state?.trim() || null,
      country: data?.country?.trim() || null,
      country_code: data?.country_code?.trim().toLowerCase() || null
    }
  }

// ==========================================
// BUILD LOCATION FILTER
// ==========================================

const escapePostgrestValue = (value: string): string => {
  return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`
}

const buildLocationFilter = (
  location: UserNewsLocation
): string => {
  const filters = ['geographic_scope.eq.global']

  if (location.country_code) {
    filters.push(
      `country_code.eq.${escapePostgrestValue(location.country_code)}`
    )
  }

  if (location.state) {
    filters.push(
      `state_name.eq.${escapePostgrestValue(location.state)}`
    )
  }

  if (location.city) {
    filters.push(
      `city_name.eq.${escapePostgrestValue(location.city)}`
    )
  }

  return filters.join(',')
}

// ==========================================
// FETCH USER BOOKMARKS
// ==========================================

export const getSavedArticleIds = async (): Promise<string[]> => {
  const userId = await getCurrentUserId()

  const { data, error } = await supabase
    .from('news_bookmarks')
    .select('article_id')
    .eq('user_id', userId)

  if (error) throw error

  return (data ?? []).map(item => item.article_id)
}

// ==========================================
// FETCH NEWS ARTICLES
// ==========================================

export const getNewsArticles = async (
  options: {
    category?: NewsCategory | 'All'
    search?: string
    limit?: number
    offset?: number
    personalize?: boolean
  } = {}
): Promise<NewsResult> => {
  const {
    category = 'All',
    search = '',
    limit = 20,
    offset = 0,
    personalize = true
  } = options

  const userId = await getCurrentUserId()

  let query = supabase
    .from('news_articles')
    .select('*', { count: 'exact' })
    .eq('is_published', true)
    .order('published_at', { ascending: false, nullsFirst: false })

  // Global + user's country, state and city
  if (personalize) {
    const location = await getUserNewsLocation()
    query = query.or(buildLocationFilter(location))
  }

  if (category !== 'All') {
    query = query.eq('category', category)
  }

  const normalizedSearch = search.trim()

  if (normalizedSearch) {
    const safeSearch = normalizedSearch.replace(/[,%()]/g, ' ')

    query = query.or(
      `title.ilike.%${safeSearch}%,description.ilike.%${safeSearch}%`
    )
  }

  const [
    { data, error, count },
    { data: bookmarks, error: bookmarkError }
  ] = await Promise.all([
    query.range(offset, offset + limit - 1),

    supabase
      .from('news_bookmarks')
      .select('article_id')
      .eq('user_id', userId)
  ])

  if (error) throw error
  if (bookmarkError) throw bookmarkError

  const savedIds = new Set(
    (bookmarks ?? []).map(item => item.article_id)
  )

  const articles = (data ?? []) as NewsArticle[]

  return {
    articles: articles.map(article => ({
      ...article,
      is_saved: savedIds.has(article.id)
    })),
    total: count ?? 0
  }
}

// ==========================================
// FETCH FEATURED NEWS
// ==========================================

export const getFeaturedNews =
  async (): Promise<NewsArticleWithBookmark | null> => {
    const userId = await getCurrentUserId()
    const location = await getUserNewsLocation()

    const { data, error } = await supabase
      .from('news_articles')
      .select('*')
      .eq('is_published', true)
      .eq('is_featured', true)
      .or(buildLocationFilter(location))
      .order('published_at', { ascending: false, nullsFirst: false })
      .limit(1)
      .maybeSingle()

    if (error) throw error

    if (!data) return null

    const { data: bookmark, error: bookmarkError } =
      await supabase
        .from('news_bookmarks')
        .select('id')
        .eq('user_id', userId)
        .eq('article_id', data.id)
        .maybeSingle()

    if (bookmarkError) throw bookmarkError

    return {
      ...(data as NewsArticle),
      is_saved: Boolean(bookmark)
    }
  }

// ==========================================
// FETCH SINGLE ARTICLE
// ==========================================

export const getNewsArticleById = async (
  articleId: string
): Promise<NewsArticleWithBookmark | null> => {
  const userId = await getCurrentUserId()

  const { data, error } = await supabase
    .from('news_articles')
    .select('*')
    .eq('id', articleId)
    .eq('is_published', true)
    .maybeSingle()

  if (error) throw error

  if (!data) return null

  const { data: bookmark, error: bookmarkError } =
    await supabase
      .from('news_bookmarks')
      .select('id')
      .eq('user_id', userId)
      .eq('article_id', articleId)
      .maybeSingle()

  if (bookmarkError) throw bookmarkError

  return {
    ...(data as NewsArticle),
    is_saved: Boolean(bookmark)
  }
}

// ==========================================
// SAVE ARTICLE
// ==========================================

export const saveNewsArticle = async (
  articleId: string
): Promise<void> => {
  const userId = await getCurrentUserId()

  const { error } = await supabase
    .from('news_bookmarks')
    .upsert(
      {
        user_id: userId,
        article_id: articleId
      },
      {
        onConflict: 'user_id,article_id',
        ignoreDuplicates: true
      }
    )

  if (error) throw error
}

// ==========================================
// REMOVE ARTICLE BOOKMARK
// ==========================================

export const removeNewsBookmark = async (
  articleId: string
): Promise<void> => {
  const userId = await getCurrentUserId()

  const { error } = await supabase
    .from('news_bookmarks')
    .delete()
    .eq('user_id', userId)
    .eq('article_id', articleId)

  if (error) throw error
}

// ==========================================
// TOGGLE BOOKMARK
// ==========================================

export const toggleNewsBookmark = async (
  articleId: string,
  currentlySaved: boolean
): Promise<boolean> => {
  if (currentlySaved) {
    await removeNewsBookmark(articleId)
    return false
  }

  await saveNewsArticle(articleId)
  return true
}

// ==========================================
// FETCH SAVED ARTICLES
// ==========================================

export const getSavedNewsArticles = async (
  limit = 30,
  offset = 0
): Promise<NewsArticle[]> => {
  const userId = await getCurrentUserId()

  const { data, error } = await supabase
    .from('news_bookmarks')
    .select(`
      article_id,
      created_at,
      news_articles (*)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) throw error

  return (data ?? [])
    .map(item => item.news_articles as unknown as NewsArticle | null)
    .filter(
      (article): article is NewsArticle =>
        article !== null && article.is_published
    )
}

// ==========================================
// GET NEWS BY CATEGORY
// ==========================================

export const getNewsByCategory = async (
  category: NewsCategory,
  limit = 20
): Promise<NewsArticleWithBookmark[]> => {
  const result = await getNewsArticles({
    category,
    limit
  })

  return result.articles
}
