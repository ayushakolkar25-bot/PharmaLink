
import { useState } from 'react'
import {
  Heart,
  MessageCircle,
  Share2,
  UserPlus,
  UserCheck,
  AtSign,
  BriefcaseBusiness,
  FlaskConical,
  Handshake,
  Bell,
  MoreHorizontal,
  Check,
  Trash2
} from 'lucide-react'

import type {
  Notification,
  NotificationType
} from '../Services/notificationService'

interface NotificationItemProps {
  notification: Notification
  onClick?: (notification: Notification) => void
  onMarkAsRead?: (notificationId: string) => void
  onDelete?: (notificationId: string) => void
}

function getNotificationIcon(type: NotificationType) {
  switch (type) {
    case 'connection_request':
      return <UserPlus size={16} />

    case 'connection_accepted':
      return <UserCheck size={16} />

    case 'post_like':
      return <Heart size={16} />

    case 'post_comment':
      return <MessageCircle size={16} />

    case 'post_share':
      return <Share2 size={16} />

    case 'post_mention':
      return <AtSign size={16} />

    case 'new_follower':
      return <UserPlus size={16} />

    case 'job_update':
    case 'job_application':
      return <BriefcaseBusiness size={16} />

    case 'research_update':
      return <FlaskConical size={16} />

    case 'collaboration':
      return <Handshake size={16} />

    case 'system':
    default:
      return <Bell size={16} />
  }
}

// ==========================================
// RELATIVE TIME FORMAT
// ==========================================

function formatNotificationTime(dateString: string): string {
  const date = new Date(dateString)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  const now = Date.now()
  const difference = Math.max(0, now - date.getTime())

  const minutes = Math.floor(difference / 60000)
  const hours = Math.floor(difference / 3600000)
  const days = Math.floor(difference / 86400000)

  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days}d ago`

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() !== new Date().getFullYear()
      ? 'numeric'
      : undefined
  })
}

// ==========================================
// NOTIFICATION ITEM
// ==========================================

function NotificationItem({
  notification,
  onClick,
  onMarkAsRead,
  onDelete
}: NotificationItemProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const actorName =
    notification.actor?.full_name || 'PharmaLink'

  const actorInitials = actorName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  const handleClick = () => {
    if (!notification.is_read) {
      onMarkAsRead?.(notification.id)
    }

    onClick?.(notification)
  }

  const handleMarkAsRead = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation()
    onMarkAsRead?.(notification.id)
    setMenuOpen(false)
  }

  const handleDelete = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation()
    onDelete?.(notification.id)
    setMenuOpen(false)
  }

  return (
    <article
      className={`notification-item ${
        notification.is_read ? 'notification-read' : 'notification-unread'
      }`}
    >
      {/* ACTOR AVATAR */}

      <button
        type="button"
        className="notification-avatar-button"
        onClick={handleClick}
        aria-label={`Open notification from ${actorName}`}
      >
        {notification.actor?.avatar_url ? (
          <img
            src={notification.actor.avatar_url}
            alt={actorName}
            className="notification-avatar"
          />
        ) : (
          <span className="notification-avatar notification-avatar-initials">
            {actorInitials || 'P'}
          </span>
        )}
      </button>

      {/* NOTIFICATION CONTENT */}

      <button
        type="button"
        className="notification-content"
        onClick={handleClick}
      >
        <div className="notification-message">
          <strong className="notification-actor-name">
            {actorName}
          </strong>

          <span>{notification.message}</span>
        </div>

        {notification.actor?.headline && (
          <p className="notification-actor-headline">
            {notification.actor.headline}
          </p>
        )}

        <span className="notification-time">
          {formatNotificationTime(notification.created_at)}
        </span>
      </button>

      {/* ACTIVITY ICON */}

      <div
        className={`notification-type-icon notification-type-${notification.type}`}
        aria-label={notification.type.replaceAll('_', ' ')}
      >
        {getNotificationIcon(notification.type)}
      </div>

      {/* ACTION MENU */}

      <div className="notification-actions">
        <button
          type="button"
          className="notification-more-button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label="Notification options"
          aria-expanded={menuOpen}
        >
          <MoreHorizontal size={19} />
        </button>

        {menuOpen && (
          <div className="notification-action-menu">
            {!notification.is_read && (
              <button
                type="button"
                onClick={handleMarkAsRead}
              >
                <Check size={15} />
                Mark as read
              </button>
            )}

            <button
              type="button"
              className="notification-delete-action"
              onClick={handleDelete}
            >
              <Trash2 size={15} />
              Delete notification
            </button>
          </div>
        )}
      </div>

      {/* UNREAD INDICATOR */}

      {!notification.is_read && (
        <span
          className="notification-unread-indicator"
          aria-label="Unread notification"
        />
      )}
    </article>
  )
}

export default NotificationItem
