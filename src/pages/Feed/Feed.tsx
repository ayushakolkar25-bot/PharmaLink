import { supabase } from '../../lib/supabase'
import {
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  BookmarkCheck,
  BriefcaseBusiness,
  ChevronDown,
  ChevronRight,
  Download,
  FlaskConical,
  FileText,
  Home,
  MessageCircle,
  MoreHorizontal,
  Network,
  Newspaper,
  Send,
  Share2,
  ThumbsUp,
  Users,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import './Feed.css'

import Header from '../../components/navigation/Header'
import Sidebar from '../../components/navigation/Sidebar'
import PostComposer from '../../components/feed/PostComposer'

import {
  useAuthStore,
} from '../../stores/authStore'

interface PostDocument {
  name: string
  path: string
  type: string
  size: number
}

interface FeedPost {
  id: string
  authorId: string
  authorName: string
  initials: string
  role: string
  time: string
  createdAt: string
  type: 'post' | 'research' | 'discussion'
  content: string[]
  tags: string[]
  mediaUrls: string[]
  documents: PostDocument[]
  likes: number
  comments: number
  shares: number
  liked: boolean
  saved: boolean
  researchTitle?: string
  researchMeta?: string
}

interface CommentItem {
  id: string
  postId: string
  author: string
  initials: string
  content: string
}

const pharmalinkNews = [
  {
    category: 'INDUSTRY',
    title: 'What pharmacy professionals are watching this week',
    time: 'Today',
  },
  {
    category: 'RESEARCH',
    title: 'New directions in drug delivery and clinical research',
    time: 'Yesterday',
  },
  {
    category: 'CAREERS',
    title: 'Skills in demand across pharmacy and life sciences',
    time: '2 days ago',
  },
]

const initialComments: CommentItem[] = []



type FeedFilter =
  | 'For You'
  | 'Following'
  | 'Trending'
  | 'Latest'

type SortMode =
  | 'Top'
  | 'Latest'

function Feed() {
  const {
    currentUser,
  } = useAuthStore()


  const [sortMode, setSortMode] = useState<SortMode>('Top')
  const [posts, setPosts] = useState<FeedPost[]>([])
  const [postsLoading, setPostsLoading] = useState(true)
  const [postsError, setPostsError] = useState('')

  const [comments, setComments] =
    useState<CommentItem[]>(initialComments)

  const [activeFilter, setActiveFilter] =
    useState<FeedFilter>('For You')

  const [sortOpen, setSortOpen] =
    useState(false)

  const [commentOpen, setCommentOpen] = useState<string | null>(null)


  const [commentText, setCommentText] =
    useState('')

  const [shareMessage, setShareMessage] = useState<string | null>(null)
  const [shareMenuOpen, setShareMenuOpen] = useState<string | null>(null)



  const [postMenuOpen, setPostMenuOpen] = useState<string | null>(null)

  const [feedOptionsOpen, setFeedOptionsOpen] =
    useState(false)

  const [hiddenPostIds, setHiddenPostIds] = useState<string[]>([])
  const [connectedPeople, setConnectedPeople] = useState<string[]>([])

  useEffect(() => {
  async function fetchPosts() {
    setPostsLoading(true)
    setPostsError('')

    const { data, error } = await supabase
      .from('posts')
      .select(`
        id,
        author_id,
        type,
        content,
        media_urls,
        documents,
        tags,
        research_title,
        research_field,
        created_at,
        profiles (
          id,
          name,
          headline,
          avatar_url
        )
      `)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching posts:', error)
      setPostsError(error.message)
      setPostsLoading(false)
      return
    }

    const formattedPosts: FeedPost[] = (data ?? []).map((post: any) => {
      const author = Array.isArray(post.profiles)
        ? post.profiles[0]
        : post.profiles

      const authorName = author?.name || 'PharmaLink Member'

      const initials = authorName
        .split(' ')
        .map((part: string) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()

      return {
        id: post.id,
        authorId: post.author_id,
        authorName,
        initials,
        role: author?.headline || 'Pharmacy Professional',
        time: new Date(post.created_at).toLocaleDateString(),
        createdAt: post.created_at,
        type:
          post.type === 'research'
            ? 'research'
            : post.type === 'discussion'
              ? 'discussion'
              : 'post',
        content: post.content ? [post.content] : [],
        tags: post.tags || [],
        mediaUrls: post.media_urls || [],
        documents: (post.documents ?? []) as PostDocument[],
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false,
        saved: false,
        researchTitle: post.research_title || undefined,
        researchMeta: post.research_field || undefined,
      }
    })

    setPosts(formattedPosts)
    setPostsLoading(false)
  }

  void fetchPosts()
}, [])

  const userInitials =
    currentUser?.initials ?? 'AA'

  const userName =
    currentUser?.name ?? 'Ayush Akolkar'

  const userHeadline =
    currentUser?.headline ??
    'Pharmacy Professional'

  const displayName =
    userName.split(' ')[0] || 'there'

  /*
   * =========================================================
   * FILTER + SORT
   * =========================================================
   */

  const visiblePosts = useMemo(() => {
    const result = posts.filter(
      (post) => !hiddenPostIds.includes(post.id),
    )

    if (activeFilter === 'Following') {
      return []
    }

    if (activeFilter === 'Trending') {
      return result.sort(
        (a, b) =>
          b.likes +
          b.comments +
          b.shares -
          (a.likes +
            a.comments +
            a.shares),
      )
    }

    if (activeFilter === 'Latest' || sortMode === 'Latest') {
      return result.sort(
        (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime(),
      )
    }

    return result.sort(
      (a, b) =>
        b.likes +
        b.comments +
        b.shares -
        (a.likes +
          a.comments +
          a.shares),
    )
  }, [
    posts,
    activeFilter,
    sortMode,
    hiddenPostIds,
  ])

  /*
   * =========================================================
   * POST CREATION
   * =========================================================
   */


async function handleCreatePost(
  content: string,
  type: string,
  attachments: File[] = [],
  documentFile: File | null = null,
): Promise<void> {
  const cleanContent = content.trim()

  if (
    !cleanContent &&
    attachments.length === 0 &&
    !documentFile
  ) {
    throw new Error('Please write something or attach a file.')
  }

  if (!currentUser?.id) {
    throw new Error('You must be signed in to publish a post.')
  }

  // Validate image and video attachments.
  const invalidFile = attachments.find(
    (file) =>
      !file.type.startsWith('image/') &&
      !file.type.startsWith('video/'),
  )

  if (invalidFile) {
    throw new Error(
      `${invalidFile.name} is not a supported image or video.`,
    )
  }

  if (attachments.length > 5) {
    throw new Error('You can upload a maximum of 5 media files.')
  }

  const oversizedMedia = attachments.find(
    (file) => file.size > 50 * 1024 * 1024,
  )

  if (oversizedMedia) {
    throw new Error(
      `${oversizedMedia.name} exceeds the 50 MB file limit.`,
    )
  }

  // Validate the document.
  if (documentFile) {
    const allowedExtensions = /\.(pdf|doc|docx|ppt|pptx|txt)$/i

    if (!allowedExtensions.test(documentFile.name)) {
      throw new Error(
        'Only PDF, Word, PowerPoint and TXT documents are supported.',
      )
    }

    if (documentFile.size > 20 * 1024 * 1024) {
      throw new Error('Document size must be 20 MB or less.')
    }
  }

  const databasePostType =
    type === 'research'
      ? 'research'
      : type === 'discussion'
        ? 'discussion'
        : 'post'

  const uploadedMediaPaths: string[] = []
  const uploadedDocumentPaths: string[] = []

  try {
    // 1. Upload images and videos.
    const mediaUrls: string[] = []

    for (const file of attachments) {
      const safeFileName = file.name.replace(
        /[^a-zA-Z0-9._-]/g,
        '_',
      )

      const filePath =
        `${currentUser.id}/${crypto.randomUUID()}/${safeFileName}`

      const { error: uploadError } = await supabase
        .storage
        .from('post-media')
        .upload(filePath, file, {
          contentType: file.type,
          upsert: false,
        })

      if (uploadError) {
        throw new Error(
          `Unable to upload ${file.name}: ${uploadError.message}`,
        )
      }

      uploadedMediaPaths.push(filePath)

      const { data: publicUrlData } = supabase
        .storage
        .from('post-media')
        .getPublicUrl(filePath)

      mediaUrls.push(publicUrlData.publicUrl)
    }

    // 2. Upload the document to the private bucket.
    const documents: PostDocument[] = []

    if (documentFile) {
      const safeFileName = documentFile.name.replace(
        /[^a-zA-Z0-9._-]/g,
        '_',
      )

      const documentPath =
        `${currentUser.id}/${crypto.randomUUID()}/${safeFileName}`

      const { error: documentUploadError } = await supabase
        .storage
        .from('post-documents')
        .upload(documentPath, documentFile, {
          contentType:
            documentFile.type || 'application/octet-stream',
          upsert: false,
        })

      if (documentUploadError) {
        throw new Error(
          `Unable to upload ${documentFile.name}: ${documentUploadError.message}`,
        )
      }

      uploadedDocumentPaths.push(documentPath)

      documents.push({
        name: documentFile.name,
        path: documentPath,
        type: documentFile.type || 'application/octet-stream',
        size: documentFile.size,
      })
    }

    // 3. Save the post and attachment metadata in PostgreSQL.
    const { data, error } = await supabase
      .from('posts')
      .insert({
        author_id: currentUser.id,
        type: databasePostType,
        content: cleanContent,
        tags: [],
        media_urls: mediaUrls,
        documents,
      })
      .select(`
        id,
        author_id,
        type,
        content,
        media_urls,
        documents,
        created_at
      `)
      .single()

    if (error) {
      throw new Error(
        error?.message || 'The post could not be saved.'
      )
    }

    // 4. Display the new post immediately.
    const newPost: FeedPost = {
      id: data.id,
      authorId: data.author_id,
      authorName: userName,
      initials: userInitials,
      role: userHeadline,
      time: 'now',
      createdAt: data.created_at,

      type:
        data.type === 'research'
          ? 'research'
          : data.type === 'discussion'
            ? 'discussion'
            : 'post',

      content: data.content ? [data.content] : [],
      tags: [],
      mediaUrls: data.media_urls || [],
      documents: (data.documents ?? []) as PostDocument[],

      likes: 0,
      comments: 0,
      shares: 0,
      liked: false,
      saved: false,
    }

    setPosts((current) => [newPost, ...current])

  } catch (error) {
    // 5. Clean up uploaded media if post creation fails.
    if (uploadedMediaPaths.length > 0) {
      const { error: cleanupError } = await supabase
        .storage
        .from('post-media')
        .remove(uploadedMediaPaths)

      if (cleanupError) {
        console.error('Media cleanup failed:', cleanupError)
      }
    }

    // 6. Clean up the document if post creation fails.
    if (uploadedDocumentPaths.length > 0) {
      const { error: cleanupError } = await supabase
        .storage
        .from('post-documents')
        .remove(uploadedDocumentPaths)

      if (cleanupError) {
        console.error('Document cleanup failed:', cleanupError)
      }
    }

    console.error('Error publishing post:', error)

    throw error instanceof Error
      ? error
      : new Error('Unable to publish your post.')
  }
}

  /*
   * =========================================================
   * LIKE
   * =========================================================
   */

  function handleLike(
    postId: string,
  ) {
    setPosts((current) =>
      current.map((post) => {
        if (post.id !== postId) {
          return post
        }

        return {
          ...post,
          liked: !post.liked,
          likes:
            post.liked
              ? Math.max(
                  0,
                  post.likes - 1,
                )
              : post.likes + 1,
        }
      }),
    )
  }

  /*
   * =========================================================
   * SAVE
   * =========================================================
   */

  function handleSave(
    postId: string,
  ) {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? {
              ...post,
              saved: !post.saved,
            }
          : post,
      ),
    )
  }

  /*
   * =========================================================
   * COMMENT
   * =========================================================
   */

  function toggleComments(
    postId: string,
  ) {
    setCommentOpen((current) =>
      current === postId
        ? null
        : postId,
    )

    setCommentText('')
  }

  function handleCommentSubmit(
    postId: string,
  ) {
    const cleanComment =
      commentText.trim()

    if (!cleanComment) {
      return
    }

    const newComment: CommentItem = {
      id: Date.now().toString(),
      postId,
      author: userName,
      initials: userInitials,
      content: cleanComment,
    }

    setComments((current) => [
      ...current,
      newComment,
    ])

    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments:
                post.comments + 1,
            }
          : post,
      ),
    )

    setCommentText('')
  }


  function toggleShareMenu(postId: string) {
    setShareMenuOpen((current) =>
      current === postId ? null : postId,
    )
  }

async function handleCopyLink(post: FeedPost) {
  const postUrl = new URL(window.location.href)
  postUrl.hash = `post-${post.id}`

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(postUrl.toString())
    } else {
      throw new Error('Clipboard API unavailable')
    }

    setShareMenuOpen(null)
    setShareMessage(post.id)

    window.setTimeout(() => {
      setShareMessage((current) =>
        current === post.id ? null : current,
      )
    }, 2000)
  } catch (error) {
    console.error('Clipboard API failed:', error)

    // Fallback: copy using a temporary text field.
    try {
      const textArea = document.createElement('textarea')
      textArea.value = postUrl.toString()
      textArea.style.position = 'fixed'
      textArea.style.left = '-9999px'

      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      const copied = document.execCommand('copy')
      document.body.removeChild(textArea)

      if (!copied) {
        throw new Error('Fallback copy failed')
      }

      setShareMenuOpen(null)
      setShareMessage(post.id)

      window.setTimeout(() => {
        setShareMessage((current) =>
          current === post.id ? null : current,
        )
      }, 2000)
    } catch (fallbackError) {
      console.error('Fallback clipboard copy failed:', fallbackError)
      setShareMenuOpen(null)
    }
  }
}

  function handleRepost(postId: string) {
    const originalPost = posts.find(
      (post) => post.id === postId,
    )

    if (!originalPost) return

    const repost: FeedPost = {
      ...originalPost,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      authorId: currentUser?.id ?? 'user-001',
      authorName: userName,
      initials: userInitials,
      role: userHeadline,
      time: 'now',
      content: [
        `Reposted from ${originalPost.authorName}`,
        ...originalPost.content,
      ],
      likes: 0,
      comments: 0,
      shares: 0,
      liked: false,
      saved: false,
    }

    setPosts((current) => [
      repost,
      ...current.map((post) =>
        post.id === postId
          ? { ...post, shares: post.shares + 1 }
          : post,
      ),
    ])

    setShareMenuOpen(null)
    setShareMessage(repost.id)
    window.setTimeout(() => {
      setShareMessage((current) =>
        current === repost.id ? null : current,
      )
    }, 2000)
  }


  /*
   * ---------------------------------------------------------
   * POST MENU
   * ---------------------------------------------------------
   */

  function togglePostMenu(
    postId: string,
  ) {
    setPostMenuOpen((current) =>
      current === postId ? null : postId,
    )
  }

  function handleHidePost(postId: string) {
    setHiddenPostIds((current) =>
      current.includes(postId)
        ? current
        : [...current, postId],
    )
    setPostMenuOpen(null)
  }

  function handleCopyPost(post: FeedPost) {
    const textToCopy = [
      post.authorName,
      ...post.content,
      post.tags.join(' '),
    ]
      .filter(Boolean)
      .join('\n\n')

    if (navigator.clipboard) {
      void navigator.clipboard.writeText(textToCopy)
    }

    setPostMenuOpen(null)
    setShareMessage(post.id)

    window.setTimeout(() => {
      setShareMessage((current) =>
        current === post.id ? null : current,
      )
    }, 1200)
  }

  /*
   * ---------------------------------------------------------
   * FEED OPTIONS
   * ---------------------------------------------------------
   */

  function resetFeedView() {
    setActiveFilter('For You')
    setSortMode('Top')
    setFeedOptionsOpen(false)
  }

  function restoreHiddenPosts() {
    setHiddenPostIds([])
    setFeedOptionsOpen(false)
  }

  /*
   * ---------------------------------------------------------
   * NETWORK CONNECTION
   * ---------------------------------------------------------
   */

  function toggleConnection(name: string) {
    setConnectedPeople((current) =>
      current.includes(name)
        ? current.filter((person) => person !== name)
        : [...current, name],
    )
  }

  return (
    <div className="feed-page">
      <Header />

      <main className="feed-main">
        <div className="feed-layout">


          <aside className="feed-left-column">
            <Sidebar />
          </aside>

          <section className="feed-center-column">

            {/* Welcome */}

            <div className="feed-welcome">
              <div>
                <span>
                  YOUR NETWORK
                </span>

                <h1>
                  Good to see you,{' '}
                  {displayName}.
                </h1>
              </div>

              <div className="feed-heading-actions">

                <button
                  type="button"
                  className="feed-more-button"
                  aria-label="Feed options"
                  aria-expanded={
                    feedOptionsOpen
                  }
                  onClick={() =>
                    setFeedOptionsOpen((current) =>
                      !current,
                    )
                  }
                >
                  <MoreHorizontal
                    size={19}
                  />
                </button>

                {feedOptionsOpen && (
                  <div
                    className="feed-options-menu"
                    role="menu"
                  >

                    <button
                      type="button"
                      onClick={resetFeedView}
                    >
                      Reset feed view
                    </button>

                    <button
                      type="button"
                      onClick={restoreHiddenPosts}
                      disabled={
                        hiddenPostIds.length === 0
                      }
                    >
                      Restore hidden posts
                    </button>

                  </div>
                )}

              </div>
            </div>

            {/* Composer */}

            <PostComposer
              userInitials={
                userInitials
              }
              userName={
                userName
              }
              onSubmit={
                handleCreatePost
              }
            />

            {/* Feed filters */}

            <section className="feed-controls">
              <div className="feed-filter-tabs" role="tablist" aria-label="Feed filters">
                {(
                  [
                    'For You',
                    'Following',
                    'Trending', 
                    'Latest',
                  ] as FeedFilter[]
                  ).map((filter) => (
                    <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === filter}
                    className={
                      activeFilter === filter ? 'active' : ''
                    }
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="feed-sort">
                <span className="feed-sort-label">
                  Showing <strong>{activeFilter}</strong> posts
                </span>

                <div className="feed-sort-wrapper">
                  <button
                    type="button"
                    className="feed-sort-button"
                    onClick={() => setSortOpen((current) => !current)}
                    aria-expanded={sortOpen}
                    aria-haspopup="true"
                  >
                    <span className="feed-sort-caption">Sort by</span>
                    <strong>{sortMode}</strong>
                    <ChevronDown size={15} aria-hidden="true" />
                  </button>

                  {sortOpen && (
                    <div className="feed-sort-menu" role="menu">
                      {(['Top', 'Latest'] as SortMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          role="menuitem"
                          className={sortMode === mode ? 'active' : ''}
                          onClick={() => {
                            setSortMode(mode)
                            setSortOpen(false)
                          }}
                        >
                          <span>{mode === 'Top' ? 'Top posts' : 'Most recent'}</span>
                          {sortMode === mode && (
                            <Check size={15} aria-hidden="true" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Posts */}

            <div className="feed-post-list">

              {postsLoading ? (
              <div className="feed-empty-state">
                <p>Loading PharmaLink posts...</p>
              </div>
              ) : postsError ? (
              <div className="feed-empty-state">
                <h2>Unable to load posts.</h2>
                <p>{postsError}</p>
              </div>
              ) : visiblePosts.length === 0 ? (
                <div className="feed-empty-state">
                  <Users
                    size={28}
                  />

                  <h2>
                    Nothing here yet.
                  </h2>

                  <p>
                    Follow more pharmacy
                    professionals to build
                    your network.
                  </p>

                  <Link
                    to="/network"
                  >
                    Explore your network
                    <ArrowRight
                      size={14}
                    />
                  </Link>
                </div>
              ) : (
                visiblePosts.map(
                  (post) => (
                    <FeedPostCard
                      key={post.id}
                      post={post}
                      comments={
                        comments.filter(
                          (comment) =>
                            comment.postId ===
                            post.id,
                        )
                      }
                      commentOpen={
                        commentOpen ===
                        post.id
                      }
                      commentText={
                        commentText
                      }
                      shareMessage={
                        shareMessage ===
                        post.id
                      }
                      onLike={
                        handleLike
                      }
                      onSave={
                        handleSave
                      }
                      onCommentToggle={
                        toggleComments
                      }
                      onCommentTextChange={
                        setCommentText
                      }
                      onCommentSubmit={
                        handleCommentSubmit
                      }
         
                      shareMenuOpen={shareMenuOpen === post.id}
                      onShare={toggleShareMenu}
                      onCopyLink={handleCopyLink}
                      onRepost={handleRepost}

                      
                      postMenuOpen={
                        postMenuOpen ===
                        post.id
                      }
                      onPostMenuToggle={
                        togglePostMenu
                      }
                      onHidePost={
                        handleHidePost
                      }
                      onCopyPost={
                        handleCopyPost
                      }
                    />
                  ),
                )
              )}

            </div>
          </section>

          {/* =====================================================
              RIGHT COLUMN
          ====================================================== */}

          <aside className="feed-right-column">

            {/* PharmaLink News */}

            <section className="feed-news-card">

              <div className="feed-news-heading">

                <div>
                  <span>
                    PHARMALINK
                  </span>

                  <h2>
                    PharmaLink News
                  </h2>
                </div>

                <Newspaper
                  size={18}
                />

              </div>

              <div className="feed-news-list">

                {pharmalinkNews.map(
                  (item, index) => (
                    <Link
                      to="/news"
                      className={`feed-news-item ${
                        index === 0
                          ? 'featured'
                          : ''
                      }`}
                      key={item.title}
                    >

                      <span className="feed-news-category">
                        {item.category}
                      </span>

                      <strong>
                        {item.title}
                      </strong>

                      <span className="feed-news-time">
                        {item.time}
                      </span>

                    </Link>
                  ),
                )}

              </div>

              <Link
                to="/news"
                className="feed-news-footer"
              >
                View all news
                <ArrowRight
                  size={14}
                />
              </Link>

            </section>

            {/* Research */}

            <section className="feed-discover-card">

              <div className="feed-card-heading">

                <div>
                  <span>
                    RESEARCH SPOTLIGHT
                  </span>

                  <h2>
                    Discover what's
                    happening.
                  </h2>
                </div>

                <FlaskConical
                  size={18}
                />

              </div>

              <div className="feed-research-feature">

                <span>
                  DRUG DISCOVERY
                </span>

                <strong>
                  Emerging approaches in pharmaceutical research
                </strong>

                <p>
                  Explore research, researchers and conversations shaping pharmacy.
                </p>

                <Link
                  to="/research"
                >
                  Explore research
                  <ArrowRight
                    size={14}
                  />
                </Link>

              </div>

            </section>

            {/* Jobs */}

            <section className="feed-discover-card">

              <div className="feed-card-heading">

                <div>
                  <span>
                    CAREER
                  </span>

                  <h2>
                    Opportunities
                    for you.
                  </h2>
                </div>

                <BriefcaseBusiness
                  size={18}
                />

              </div>

              <div className="feed-job-list">

                <JobLink
                  title="Clinical Pharmacist"
                  location="Mumbai · Hybrid"
                />

                <JobLink
                  title="Research Associate"
                  location="Bengaluru · On-site"
                />

                <JobLink
                  title="Pharmacy Intern"
                  location="Pune · Hybrid"
                />

              </div>

              <Link
                to="/jobs"
                className="feed-card-footer-link"
              >
                See all opportunities
                <ArrowRight
                  size={14}
                />
              </Link>

            </section>

            {/* People */}

            <section className="feed-discover-card">

              <div className="feed-card-heading">

                <div>
                  <span>
                    NETWORK
                  </span>

                  <h2>
                    People you may
                    know.
                  </h2>
                </div>

                <Users
                  size={18}
                />

              </div>

              <div className="feed-people-list">

                <PersonSuggestion
                  initials="AS"
                  name="Ananya Sharma"
                  role="Clinical Pharmacist"
                  connected={
                    connectedPeople.includes(
                      'Ananya Sharma',
                    )
                  }
                  onToggle={
                    toggleConnection
                  }
                />

                <PersonSuggestion
                  initials="RM"
                  name="Rahul Mehta"
                  role="Pharmaceutical Researcher"
                  connected={
                    connectedPeople.includes(
                      'Rahul Mehta',
                    )
                  }
                  onToggle={
                    toggleConnection
                  }
                />

                <PersonSuggestion
                  initials="NS"
                  name="Neha Singh"
                  role="Pharmacy Student"
                  connected={
                    connectedPeople.includes(
                      'Neha Singh',
                    )
                  }
                  onToggle={
                    toggleConnection
                  }
                />

              </div>

              <Link
                to="/network"
                className="feed-card-footer-link"
              >
                Grow your network
                <ArrowRight
                  size={14}
                />
              </Link>

            </section>

            {/* Trending */}

            <section className="feed-trending">

              <span>
                TRENDING IN PHARMACY
              </span>

              <h2>
                What professionals are discussing.
              </h2>

              <div className="feed-trending-tags">

                <span>
                  #Pharmacovigilance
                </span>

                <span>
                  #ClinicalResearch
                </span>

                <span>
                  #DrugDiscovery
                </span>

                <span>
                  #PharmacyCareers
                </span>

                <span>
                  #RegulatoryAffairs
                </span>

              </div>

            </section>

            {/* Organization */}

            <section className="feed-discover-card">

              <div className="feed-card-heading">

                <div>
                  <span>
                    PHARMALINK
                  </span>

                  <h2>
                    Build your
                    professional
                    presence.
                  </h2>
                </div>

                <Network
                  size={18}
                />

              </div>

              <p className="feed-network-copy">
                Connect with pharmacy
                professionals, discover
                opportunities and build
                meaningful relationships.
              </p>

              <Link
                to="/profile"
                className="feed-card-footer-link"
              >
                Complete your profile
                <ArrowRight
                  size={14}
                />
              </Link>

            </section>

          </aside>
        </div>
      </main>

      {/* Mobile navigation */}

      <nav className="feed-bottom-nav">

        <Link
          to="/feed"
          className="active"
        >
          <Home size={19} />
          <span>
            Home
          </span>
        </Link>

        <Link
          to="/network"
        >
          <Network size={19} />
          <span>
            Network
          </span>
        </Link>

        <Link
          to="/jobs"
        >
          <BriefcaseBusiness
            size={19}
          />
          <span>
            Jobs
          </span>
        </Link>

        <Link
          to="/messages"
        >
          <MessageCircle
            size={19}
          />
          <span>
            Messages
          </span>
        </Link>

        <Link
          to="/profile"
        >
          <span className="bottom-avatar">
            {userInitials}
          </span>

          <span>
            Me
          </span>
        </Link>

      </nav>
    </div>
  )
}

/*
 * =========================================================
 * POST CARD
 * =========================================================
 */

interface FeedPostCardProps {
  post: FeedPost
  comments: CommentItem[]
  commentOpen: boolean
  commentText: string
  shareMessage: boolean
  onLike: (
    postId: string,
  ) => void
  onSave: (
    postId: string,
  ) => void
  onCommentToggle: (
    postId: string,
  ) => void
  onCommentTextChange: (
    value: string,
  ) => void
  onCommentSubmit: (
    postId: string,
  ) => void
  shareMenuOpen: boolean
  onShare: (postId: string) => void
  onCopyLink: (post: FeedPost) => void
  onRepost: (postId: string) => void  
  postMenuOpen: boolean
  onPostMenuToggle: (
    postId: string,
  ) => void
  onHidePost: (
    postId: string,
  ) => void
  onCopyPost: (
    post: FeedPost,
  ) => void
}

function FeedPostCard({
  post,
  comments,
  commentOpen,
  commentText,
  //shareMessage, 
  shareMenuOpen,
  onLike,
  onSave,
  onCommentToggle,
  onCommentTextChange,
  onCommentSubmit,
  onShare,
  onCopyLink,
  onRepost,
  postMenuOpen,
  onPostMenuToggle,
  onHidePost,
  onCopyPost,
}: FeedPostCardProps) {
  async function handleDocumentDownload(doc: PostDocument) {
  const { data, error } = await supabase
    .storage
    .from('post-documents')
    .createSignedUrl(doc.path, 60, {
    download: doc.name,
  })

  if (error || !data?.signedUrl) {
    console.error('Document download failed:', error)
    alert('Unable to download this document. Please try again.')
    return
  }

  const link = window.document.createElement('a')
  link.href = data.signedUrl
  link.download = doc.name
  link.target = '_blank'

  window.document.body.appendChild(link)
  link.click()
  window.document.body.removeChild(link)
}
  return (
    <article className="feed-post" id={`post-${post.id}`}>

      <div className="feed-post-header">

        <div
          className={`feed-post-avatar ${
            post.type === 'research'
              ? 'blue'
              : ''
          }`}
        >
          {post.initials}
        </div>

        <div className="feed-post-author">

          <strong>
            {post.authorName}
          </strong>

          <span>
            {post.role}
            {' · '}
            {post.time}
          </span>

        </div>

        <button
          type="button"
          className={
            `feed-post-more ${
              postMenuOpen
                ? 'active'
                : ''
            }`
          }
          aria-label="Post options"
          aria-expanded={postMenuOpen}
          onClick={() =>
            onPostMenuToggle(post.id)
          }
        >
          <MoreHorizontal
            size={18}
          />
        </button>

        {postMenuOpen && (
          <div
            className="feed-post-menu"
            role="menu"
          >

            <button
              type="button"
              onClick={() =>
                onCopyPost(post)
              }
            >
              <Copy size={14} />
              <span>Copy post</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onHidePost(post.id)
              }
            >
              <Check size={14} />
              <span>Hide this post</span>
            </button>

          </div>
        )}

      </div>

      <div className="feed-post-body">

        {post.content.map(
          (paragraph, index) => (
            <p key={index}>
              {paragraph}
            </p>
          ),
        )}

      </div>

      {post.researchTitle && (
        <div className="feed-post-opportunity">

          <div className="feed-opportunity-icon">
            <FlaskConical
              size={19}
            />
          </div>

          <div>

            <strong>
              {post.researchTitle}
            </strong>

            <span>
              {post.researchMeta}
            </span>

          </div>

          <ChevronRight
            size={16}
          />

        </div>
      )}

      {post.mediaUrls && post.mediaUrls.length > 0 && (
  <div className="feed-post-media">
    {post.mediaUrls.map((url, index) => {
      const pathname = new URL(url).pathname.toLowerCase()

      const isVideo = /\.(mp4|webm|mov|m4v|ogg)$/i.test(pathname)

      return isVideo ? (
        <video
          key={`${url}-${index}`}
          src={url}
          controls
          preload="metadata"
          className="feed-post-video"
        />
      ) : (
        <img
          key={`${url}-${index}`}
          src={url}
          alt={`Post attachment ${index + 1}`}
          loading="lazy"
          className="feed-post-image"
        />
      )
    })}
  </div>
)}
{post.documents && post.documents.length > 0 && (
  <div className="feed-post-documents">
    {post.documents.map((doc, index) => (
      <div
        className="feed-post-document"
        key={`${doc.path}-${index}`}
      >
        <div className="feed-post-document-icon">
          <FileText size={22} />
        </div>

        <div className="feed-post-document-info">
          <strong>{doc.name}</strong>

          <span>
            {(doc.size / (1024 * 1024)).toFixed(2)} MB
          </span>
        </div>

        <button
          type="button"
          onClick={() => handleDocumentDownload(doc)}
          aria-label={`Download ${doc.name}`}
          title="Download document"
        >
          <Download size={18} />
        </button>
      </div>
    ))}
  </div>
)}

      {post.tags.length > 0 && (
        <div className="feed-post-tags">

          {post.tags.map(
            (tag) => (
              <span key={tag}>
                {tag}
              </span>
            ),
          )}

        </div>
      )}

      <div className="feed-post-stats">

        <span>
          {post.likes}{' '}
          {post.likes === 1
            ? 'reaction'
            : 'reactions'}
        </span>

        <span>
          {post.comments}{' '}
          {post.comments === 1
            ? 'comment'
            : 'comments'}
          {' · '}
          {post.shares}{' '}
          {post.shares === 1
            ? 'share'
            : 'shares'}
        </span>

      </div>

      <div className="feed-post-actions">

        <button
          type="button"
          className={
            post.liked
              ? 'active'
              : ''
          }
          onClick={() =>
            onLike(post.id)
          }
        >
          <ThumbsUp
            size={17}
            fill={
              post.liked
                ? 'currentColor'
                : 'none'
            }
          />

          <span>
            {post.liked
              ? 'Liked'
              : 'Like'}
          </span>
        </button>

        <button
          type="button"
          className={
            commentOpen
              ? 'active'
              : ''
          }
          onClick={() =>
            onCommentToggle(
              post.id,
            )
          }
        >
          <MessageCircle
            size={17}
          />

          <span>
            Comment
          </span>
        </button>

        <div className="feed-share-wrapper">
          <button
            type="button"
            className={shareMenuOpen ? 'active' : ''}
            onClick={() => onShare(post.id)}
            aria-expanded={shareMenuOpen}
            aria-haspopup="menu"
            >
              <Share2 size={17} />
              <span>Share</span>

            </button>
            {shareMenuOpen && (
              <div className="feed-share-menu" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => onCopyLink(post)}
                >
                    <Copy size={15} />
                    <span>Copy link</span>

                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => onRepost(post.id)}
                  >
                    <Share2 size={15} />
                    <span>Repost</span>

                  </button>
              </div>
            )}
          </div>

        <button
          type="button"
          className={
            post.saved
              ? 'active'
              : ''
          }
          onClick={() =>
            onSave(post.id)
          }
        >
          {post.saved ? (
            <BookmarkCheck
              size={17}
            />
          ) : (
            <Bookmark
              size={17}
            />
          )}

          <span>
            {post.saved
              ? 'Saved'
              : 'Save'}
          </span>
        </button>
        </div>        
      

      {commentOpen && (
        <div className="feed-comments">

          {comments.length > 0 && (
            <div className="feed-comment-list">

              {comments.map(
                (comment) => (
                  <div
                    className="feed-comment"
                    key={comment.id}
                  >

                    <div className="feed-comment-avatar">
                      {comment.initials}
                    </div>

                    <div className="feed-comment-content">

                      <strong>
                        {comment.author}
                      </strong>

                      <p>
                        {comment.content}
                      </p>

                    </div>

                  </div>
                ),
              )}

            </div>
          )}

          <div className="feed-comment-form">

            <div className="feed-comment-avatar">
              {post.initials}
            </div>

            <input
              type="text"
              value={commentText}
              onChange={(event) =>
                onCommentTextChange(
                  event.target.value,
                )
              }
              onKeyDown={(event) => {
                if (
                  event.key ===
                  'Enter'
                ) {
                  onCommentSubmit(
                    post.id,
                  )
                }
              }}
              placeholder="Add a comment..."
              aria-label="Add a comment"
            />

            <button
              type="button"
              onClick={() =>
                onCommentSubmit(
                  post.id,
                )
              }
              disabled={
                !commentText.trim()
              }
              aria-label="Send comment"
            >
              <Send
                size={16}
              />
            </button>

          </div>

        </div>
      )}

    </article>
  )
}

/*
 * =========================================================
 * JOB LINK
 * =========================================================
 */

function JobLink({
  title,
  location,
}: {
  title: string
  location: string
}) {
  return (
    <Link
      to="/jobs"
      className="feed-job-item"
    >
      <div>

        <strong>
          {title}
        </strong>

        <span>
          {location}
        </span>

      </div>

      <ChevronRight
        size={15}
      />
    </Link>
  )
}

/*
 * =========================================================
 * PERSON SUGGESTION
 * =========================================================
 */

function PersonSuggestion({
  initials,
  name,
  role,
  connected,
  onToggle,
}: {
  initials: string
  name: string
  role: string
  connected: boolean
  onToggle: (name: string) => void
}) {
  return (
    <div className="feed-person">

      <div className="feed-person-avatar">
        {initials}
      </div>

      <div className="feed-person-info">

        <strong>
          {name}
        </strong>

        <span>
          {role}
        </span>

      </div>

      <Link
        to="/network"
        className={`feed-person-connect ${
          connected ? 'connected' : ''
        }`}
        aria-label={`${
          connected
            ? 'Connected with'
            : 'Connect with'
        } ${name}`}
        aria-pressed={connected}
        onClick={() =>
          onToggle(name)
        }
      >
        {connected ? (
          <Check size={13} />
        ) : (
          '+'
        )}
      </Link>

    </div>
  )
}

export default Feed

/*
 * =====================================================================
 * PHARMALINK PRODUCT NOTES — ADDITIVE UX BEHAVIOUR
 * =====================================================================
 *
 * The original feed architecture remains intact above. The following
 * notes document why the small enhancements were added rather than
 * replacing the existing page structure.
 *
 * 01. Post options are intentionally practical: copying a post and
 *     hiding a post are actions users can understand without training.
 *
 * 02. Feed options expose only view-reset controls. This keeps the
 *     top-right menu from becoming a generic settings drawer.
 *
 * 03. Connection buttons are stateful. A successful local interaction
 *     is reflected immediately, which makes the sidebar feel like part
 *     of the actual product instead of static placeholder content.
 *
 * 04. Hidden posts are kept in a small in-memory list. This is suitable
 *     for the current front-end implementation and can later be moved
 *     to a server preference without changing the component contract.
 *
 * 05. No decorative gradients, floating glass cards, oversized marketing
 *     blocks, or large empty promotional areas are introduced here.
 *     The feed remains content-first and task-oriented.
 *
 * 06. Existing routes, post data, like/save/comment/share handlers,
 *     filters, sorting, composer integration, sidebar integration and
 *     mobile navigation are deliberately preserved.
 *
 * 07. The CSS companion file adds an override layer rather than deleting
 *     earlier rules. That makes the visual update reversible and keeps
 *     the project's original class system intact.
 *
 * 08. The page is designed around a real product principle: every visible
 *     element should either help the user publish, discover, decide, or
 *     navigate. Visual polish should support those actions, not compete
 *     with them.
 *
 * =====================================================================
 */
