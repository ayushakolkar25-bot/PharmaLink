
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Search, CheckCheck, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import Header from '../../components/navigation/Header'
import Sidebar from '../../components/navigation/Sidebar'

import NotificationItem from './components/NotificationItem'
import NotificationFilters, {
  type NotificationFilterType
} from './components/NotificationFilters'
import NotificationEmptyState from './components/NotificationEmptyState'

import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  subscribeToNotifications,
  unsubscribeFromNotifications,
  type Notification
} from './Services/notificationService'

import './Notifications.css'

const PAGE_SIZE = 30

function Notifications() {
  const navigate = useNavigate()

  const [notifications, setNotifications] = useState<Notification[]>([])
  const [activeFilter, setActiveFilter] =
    useState<NotificationFilterType>('all')

  const [searchQuery, setSearchQuery] = useState('')
  const [unreadCount, setUnreadCount] = useState(0)

  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [totalNotifications, setTotalNotifications] = useState(0)
  const [currentUserId, setCurrentUserId] = useState<string | null>(null)

  const hasMore = notifications.length < totalNotifications

  // ------------------------------------------
  // FETCH NOTIFICATIONS
  // ------------------------------------------

  const fetchNotifications = useCallback(
    async (showLoader = true) => {
      if (showLoader) {
        setLoading(true)
      }

      setError(null)

      try {
        const result = await getNotifications(PAGE_SIZE, 0)

        setNotifications(result.notifications)
        setTotalNotifications(result.total)
        setUnreadCount(result.unreadCount)
      } catch (err) {
        console.error('Error fetching notifications:', err)
        setError('Unable to load notifications. Please try again.')
      } finally {
        setLoading(false)
      }
    },
    []
  )

  // ------------------------------------------
  // INITIAL LOAD AND AUTHENTICATION
  // ------------------------------------------

  useEffect(() => {
    let isMounted = true

    const initializeNotifications = async () => {
      try {
        const { supabase } = await import('../../lib/supabase')
        const {
          data: { user },
          error: authError
        } = await supabase.auth.getUser()

        if (authError) {
          throw authError
        }

        if (!user) {
          if (isMounted) {
            setLoading(false)
            navigate('/login')
          }
          return
        }

        if (isMounted) {
          setCurrentUserId(user.id)
          await fetchNotifications()
        }
      } catch (err) {
        console.error('Notification initialization error:', err)

        if (isMounted) {
          setError('Unable to load your notifications.')
          setLoading(false)
        }
      }
    }

    void initializeNotifications()

    return () => {
      isMounted = false
    }
  }, [fetchNotifications, navigate])

  // ------------------------------------------
  // REAL-TIME NOTIFICATIONS
  // ------------------------------------------

  useEffect(() => {
    if (!currentUserId) return

    const channel = subscribeToNotifications(
      currentUserId,
      (newNotification: Notification) => {
        setNotifications(previous => {
          const alreadyExists = previous.some(
            item => item.id === newNotification.id
          )

          if (alreadyExists) return previous

          return [newNotification, ...previous]
        })

        setTotalNotifications(previous => previous + 1)

        if (!newNotification.is_read) {
          setUnreadCount(previous => previous + 1)
        }
      }
    )

    return () => {
      if (channel) {
        void unsubscribeFromNotifications(channel)
      }
    }
  }, [currentUserId])

  // ------------------------------------------
  // MARK ONE NOTIFICATION AS READ
  // ------------------------------------------

  const handleMarkAsRead = async (notificationId: string) => {
    const notification = notifications.find(
      item => item.id === notificationId
    )

    if (!notification || notification.is_read) return

    // Update UI immediately
    setNotifications(previous =>
      previous.map(item =>
        item.id === notificationId
          ? { ...item, is_read: true }
          : item
      )
    )

    setUnreadCount(previous => Math.max(0, previous - 1))

    try {
      await markNotificationAsRead(notificationId)
    } catch (err) {
      console.error('Error marking notification as read:', err)
      await fetchNotifications(false)
    }
  }

  // ------------------------------------------
  // MARK ALL AS READ
  // ------------------------------------------

  const handleMarkAllAsRead = async () => {
    if (unreadCount === 0) return

    const previousNotifications = notifications
    const previousUnreadCount = unreadCount

    setNotifications(previous =>
      previous.map(item => ({ ...item, is_read: true }))
    )

    setUnreadCount(0)

    try {
      await markAllNotificationsAsRead()
    } catch (err) {
      console.error('Error marking all notifications as read:', err)

      setNotifications(previousNotifications)
      setUnreadCount(previousUnreadCount)
      setError('Could not mark all notifications as read.')
    }
  }

  // ------------------------------------------
  // DELETE NOTIFICATION
  // ------------------------------------------

  const handleDelete = async (notificationId: string) => {
    const notification = notifications.find(
      item => item.id === notificationId
    )

    if (!notification) return

    setNotifications(previous =>
      previous.filter(item => item.id !== notificationId)
    )

    setTotalNotifications(previous => Math.max(0, previous - 1))

    if (!notification.is_read) {
      setUnreadCount(previous => Math.max(0, previous - 1))
    }

    try {
      await deleteNotification(notificationId)
    } catch (err) {
      console.error('Error deleting notification:', err)
      await fetchNotifications(false)
      setError('Could not delete this notification.')
    }
  }

  // ------------------------------------------
  // LOAD MORE NOTIFICATIONS
  // ------------------------------------------

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return

    setLoadingMore(true)

    try {
      const result = await getNotifications(
        PAGE_SIZE,
        notifications.length
      )

      setNotifications(previous => {
        const existingIds = new Set(previous.map(item => item.id))
        const newItems = result.notifications.filter(
          item => !existingIds.has(item.id)
        )

        return [...previous, ...newItems]
      })

      setTotalNotifications(result.total)
      setUnreadCount(result.unreadCount)
    } catch (err) {
      console.error('Error loading more notifications:', err)
      setError('Unable to load more notifications.')
    } finally {
      setLoadingMore(false)
    }
  }

  // ------------------------------------------
  // FILTER NOTIFICATIONS
  // ------------------------------------------

  const filteredNotifications = useMemo(() => {
    let filtered = [...notifications]

    const filterTypes: Record<NotificationFilterType, string[]> = {
      all: [],
      my_posts: ['post_like', 'post_comment', 'post_share'],
      mentions: ['post_mention'],
      connections: [
        'connection_request',
        'connection_accepted',
        'new_follower'
      ],
      jobs: ['job_update', 'job_application'],
      research: ['research_update', 'collaboration']
    }

    if (activeFilter !== 'all') {
      const allowedTypes = filterTypes[activeFilter]

      filtered = filtered.filter(notification =>
        allowedTypes.includes(notification.type)
      )
    }

    const normalizedSearch = searchQuery.trim().toLowerCase()

    if (normalizedSearch) {
      filtered = filtered.filter(notification => {
        const actorName = notification.actor?.full_name ?? ''

        return (
          notification.message.toLowerCase().includes(normalizedSearch) ||
          actorName.toLowerCase().includes(normalizedSearch)
        )
      })
    }

    return filtered
  }, [notifications, activeFilter, searchQuery])

  // ------------------------------------------
  // NAVIGATE TO RELATED CONTENT
  // ------------------------------------------

  const handleNotificationClick = async (
    notification: Notification
  ) => {
    if (!notification.is_read) {
      await handleMarkAsRead(notification.id)
    }

    const entityId = notification.entity_id
    const entityType = notification.entity_type

    if (!entityId || !entityType) {
      if (notification.actor_id) {
        navigate(`/network/${notification.actor_id}`)
      }
      return
    }

    switch (entityType.toLowerCase()) {
      case 'post':
        navigate(`/feed?post=${entityId}`)
        break

      case 'job':
        navigate(`/jobs/${entityId}`)
        break

      case 'research':
      case 'research_project':
        navigate(`/research/${entityId}`)
        break

      case 'profile':
      case 'user':
        navigate(`/network/${entityId}`)
        break

      case 'conversation':
      case 'message':
        navigate('/messages')
        break

      default:
        if (notification.actor_id) {
          navigate(`/network/${notification.actor_id}`)
        }
    }
  }

  // ------------------------------------------
  // EMPTY STATE
  // ------------------------------------------

  const getEmptyStateType = () => {
    if (searchQuery.trim()) return 'search'

    switch (activeFilter) {
      case 'connections':
        return 'connections'
      case 'jobs':
        return 'jobs'
      case 'research':
        return 'research'
      default:
        return 'filtered'
    }
  }

  return (
    <div className="notifications-page">
      <Header />

      <div className="notifications-layout">
        <aside className="notifications-sidebar">
          <Sidebar />
        </aside>

        <main className="notifications-main">
          <div className="notifications-heading">
            <div>
              <h1>Notifications</h1>
              <p>
                Stay updated with your professional community.
              </p>
            </div>

            <div className="notifications-heading-actions">
              <button
                type="button"
                className="notification-refresh-button"
                onClick={() => void fetchNotifications()}
                disabled={loading}
                title="Refresh notifications"
              >
                <RefreshCw
                  size={16}
                  className={loading ? 'notification-spinning' : ''}
                />
              </button>

              <button
                type="button"
                className="notification-mark-all-button"
                onClick={() => void handleMarkAllAsRead()}
                disabled={unreadCount === 0}
              >
                <CheckCheck size={16} />
                Mark all as read
              </button>
            </div>
          </div>

          <div className="notifications-content">
            <aside className="notifications-filter-panel">
              <NotificationFilters
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                unreadCount={unreadCount}
              />
            </aside>

            <section className="notifications-feed">
              <div className="notifications-feed-header">
                <div>
                  <h2>Your activity</h2>
                  <span>
                    {unreadCount > 0
                      ? `${unreadCount} unread notifications`
                      : 'You are all caught up'}
                  </span>
                </div>

                <div className="notifications-search">
                  <Search size={16} />

                  <input
                    type="search"
                    value={searchQuery}
                    onChange={event => setSearchQuery(event.target.value)}
                    placeholder="Search notifications..."
                    aria-label="Search notifications"
                  />
                </div>
              </div>

              {error && (
                <div className="notifications-error" role="alert">
                  <span>{error}</span>
                  <button
                    type="button"
                    onClick={() => void fetchNotifications()}
                  >
                    Try again
                  </button>
                </div>
              )}

              {loading ? (
                <div className="notifications-loading">
                  <div className="notification-loader" />
                  <p>Loading your notifications...</p>
                </div>
              ) : filteredNotifications.length === 0 ? (
                <NotificationEmptyState
                  type={
                    notifications.length === 0
                      ? 'all'
                      : getEmptyStateType()
                  }
                  searchQuery={searchQuery}
                  onAction={() => navigate('/network')}
                />
              ) : (
                <>
                  <div className="notifications-list">
                    {filteredNotifications.map(notification => (
                      <NotificationItem
                        key={notification.id}
                        notification={notification}
                        onClick={() =>
                          void handleNotificationClick(notification)
                        }
                        onMarkAsRead={() =>
                          void handleMarkAsRead(notification.id)
                        }
                        onDelete={() =>
                          void handleDelete(notification.id)
                        }
                      />
                    ))}
                  </div>

                  {hasMore && !searchQuery && (
                    <div className="notifications-load-more">
                      <button
                        type="button"
                        onClick={() => void handleLoadMore()}
                        disabled={loadingMore}
                      >
                        {loadingMore
                          ? 'Loading...'
                          : 'Load more notifications'}
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Notifications
