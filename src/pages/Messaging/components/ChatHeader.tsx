
import { useState } from 'react'
import {
  Search,
  MoreHorizontal,
  UserRound,
  Info,
  X,
  Users,
  Circle
} from 'lucide-react'

export interface ChatHeaderData {
  id: string
  name: string
  initials: string
  avatarUrl?: string | null
  headline?: string
  isOnline?: boolean
  isGroup?: boolean
  participantCount?: number
}

interface ChatHeaderProps {
  conversation: ChatHeaderData
  onViewProfile?: () => void
  onSearchMessages?: () => void
  onViewInformation?: () => void
}

function ChatHeader({
  conversation,
  onViewProfile,
  onSearchMessages,
  onViewInformation
}: ChatHeaderProps) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <header className="chat-header">
      <div className="chat-header-user">
        <div className="chat-header-avatar">
          {conversation.avatarUrl ? (
            <img
              src={conversation.avatarUrl}
              alt={conversation.name}
            />
          ) : (
            <span>
              {conversation.initials ||
                conversation.name.slice(0, 2).toUpperCase()}
            </span>
          )}

          {!conversation.isGroup && (
            <span
              className={`chat-header-presence ${
                conversation.isOnline ? 'online' : 'offline'
              }`}
              title={conversation.isOnline ? 'Online' : 'Offline'}
            />
          )}
        </div>

        <div className="chat-header-user-info">
          <h2>{conversation.name}</h2>

          <p>
            {conversation.isGroup ? (
              <>
                <Users size={13} />
                {conversation.participantCount ?? 0} participants
              </>
            ) : (
              <>
                <Circle
                  size={8}
                  fill="currentColor"
                  className={conversation.isOnline ? 'online-text' : ''}
                />
                {conversation.isOnline ? 'Online' : 'Offline'}
              </>
            )}
          </p>

          {conversation.headline && (
            <span className="chat-header-headline">
              {conversation.headline}
            </span>
          )}
        </div>
      </div>

      <div className="chat-header-actions">
        <button
          type="button"
          className="chat-header-action"
          onClick={onSearchMessages}
          aria-label="Search messages"
          title="Search messages"
        >
          <Search size={19} />
        </button>

        <button
          type="button"
          className="chat-header-action"
          onClick={onViewInformation}
          aria-label="Conversation information"
          title="Conversation information"
        >
          <Info size={19} />
        </button>

        <div className="chat-header-menu-wrapper">
          <button
            type="button"
            className="chat-header-action"
            onClick={() => setShowMenu((previous) => !previous)}
            aria-label="More conversation options"
            aria-expanded={showMenu}
          >
            {showMenu ? (
              <X size={19} />
            ) : (
              <MoreHorizontal size={20} />
            )}
          </button>

          {showMenu && (
            <div className="chat-header-dropdown">
              {!conversation.isGroup && (
                <button
                  type="button"
                  onClick={() => {
                    setShowMenu(false)
                    onViewProfile?.()
                  }}
                >
                  <UserRound size={16} />
                  View profile
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setShowMenu(false)
                  onViewInformation?.()
                }}
              >
                <Info size={16} />
                Conversation information
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowMenu(false)
                  onSearchMessages?.()
                }}
              >
                <Search size={16} />
                Search messages
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default ChatHeader
