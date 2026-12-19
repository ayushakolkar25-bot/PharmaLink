
import {
 // Check,
  CheckCheck,
  Users
} from 'lucide-react'

export interface ConversationPreview {
  id: string
  name: string
  initials: string
  avatarUrl?: string | null
  headline?: string
  lastMessage?: string
  lastMessageTime?: string
  unreadCount?: number
  isOnline?: boolean
  isGroup?: boolean
  lastMessageSenderId?: string
  currentUserId?: string
}

interface ConversationItemProps {
  conversation: ConversationPreview
  isActive: boolean
  onClick: (conversationId: string) => void
}

function formatConversationTime(date?: string): string {
  if (!date) return ''

  const messageDate = new Date(date)

  if (Number.isNaN(messageDate.getTime())) return ''

  const now = new Date()

  const isToday =
    messageDate.getDate() === now.getDate() &&
    messageDate.getMonth() === now.getMonth() &&
    messageDate.getFullYear() === now.getFullYear()

  if (isToday) {
    return messageDate.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)

  const isYesterday =
    messageDate.getDate() === yesterday.getDate() &&
    messageDate.getMonth() === yesterday.getMonth() &&
    messageDate.getFullYear() === yesterday.getFullYear()

  if (isYesterday) return 'Yesterday'

  return messageDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short'
  })
}

function ConversationItem({
  conversation,
  isActive,
  onClick
}: ConversationItemProps) {
  const {
    id,
    name,
    initials,
    avatarUrl,
    headline,
    lastMessage,
    lastMessageTime,
    unreadCount = 0,
    isOnline = false,
    isGroup = false,
    lastMessageSenderId,
    currentUserId
  } = conversation

  const isOwnMessage =
    lastMessageSenderId &&
    currentUserId &&
    lastMessageSenderId === currentUserId

  const preview = lastMessage
    ? `${isOwnMessage ? 'You: ' : ''}${lastMessage}`
    : 'Start a conversation'

  return (
    <button
      type="button"
      className={`conversation-item ${isActive ? 'active' : ''}`}
      onClick={() => onClick(id)}
    >
      <div className="conversation-item-avatar">
        {avatarUrl ? (
          <img src={avatarUrl} alt={name} />
        ) : (
          <span>{initials || name.slice(0, 2).toUpperCase()}</span>
        )}

        {isGroup ? (
          <div className="conversation-group-indicator">
            <Users size={11} />
          </div>
        ) : (
          isOnline && <span className="conversation-online-indicator" />
        )}
      </div>

      <div className="conversation-item-content">
        <div className="conversation-item-top">
          <h3>{name}</h3>

          <span className="conversation-item-time">
            {formatConversationTime(lastMessageTime)}
          </span>
        </div>

        {headline && (
          <p className="conversation-item-headline">
            {headline}
          </p>
        )}

        <div className="conversation-item-bottom">
          <p className="conversation-item-preview">
            {preview}
          </p>

          <div className="conversation-item-indicators">
            {isOwnMessage && (
              <CheckCheck size={14} className="conversation-read-icon" />
            )}

            {unreadCount > 0 && (
              <span className="conversation-unread-badge">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </button>
  )
}

export default ConversationItem
