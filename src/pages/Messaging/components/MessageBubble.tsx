
import { useState } from 'react'
import {
  Check,
  //CheckCheck,
  FileText,
  //MoreHorizontal,
  Download,
  Trash2,
  X
} from 'lucide-react'

import type { Message } from '../Services/messagingService'

export interface MessageBubbleData extends Message {
  senderName?: string
  senderAvatar?: string | null
}

interface MessageBubbleProps {
  message: MessageBubbleData
  isOwnMessage: boolean
  showSender?: boolean
  onDelete?: (messageId: string) => void
}

function formatMessageTime(date: string): string {
  const messageDate = new Date(date)

  if (Number.isNaN(messageDate.getTime())) return ''

  return messageDate.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

function MessageBubble({
  message,
  isOwnMessage,
  showSender = false,
  onDelete
}: MessageBubbleProps) {
  const [showActions, setShowActions] = useState(false)

  const isDeleted = Boolean(message.deleted_at)

  const isImage =
    message.attachment_type?.startsWith('image/')

  //const isDocument = Boolean(message.attachment_url) && !isImage

  const handleDelete = () => {
    setShowActions(false)
    onDelete?.(message.id)
  }

  return (
    <div
      className={`message-row ${
        isOwnMessage ? 'message-row-own' : 'message-row-other'
      }`}
    >
      {!isOwnMessage && showSender && (
        <div className="message-sender-avatar">
          {message.senderAvatar ? (
            <img
              src={message.senderAvatar}
              alt={message.senderName || 'User'}
            />
          ) : (
            <span>
              {(message.senderName || 'U')
                .slice(0, 2)
                .toUpperCase()}
            </span>
          )}
        </div>
      )}

      <div className="message-content-wrapper">
        {!isOwnMessage && showSender && (
          <span className="message-sender-name">
            {message.senderName || 'PharmaLink member'}
          </span>
        )}

        <div
          className={`message-bubble ${
            isOwnMessage ? 'message-bubble-own' : 'message-bubble-other'
          } ${isDeleted ? 'message-bubble-deleted' : ''}`}
          onMouseEnter={() => setShowActions(true)}
          onMouseLeave={() => setShowActions(false)}
        >
          {!isDeleted && message.attachment_url && (
            <div className="message-attachment">
              {isImage ? (
                <a
                  href={message.attachment_url}
                  target="_blank"
                  rel="noreferrer"
                  className="message-image-link"
                  onClick={(event) => event.stopPropagation()}
                >
                  <img
                    src={message.attachment_url}
                    alt="Message attachment"
                    className="message-attachment-image"
                  />
                </a>
              ) : (
                <a
                  href={message.attachment_url}
                  target="_blank"
                  rel="noreferrer"
                  className="message-document"
                >
                  <div className="message-document-icon">
                    <FileText size={21} />
                  </div>

                  <div className="message-document-info">
                    <strong>Attachment</strong>
                    <span>
                      {message.attachment_type || 'Open document'}
                    </span>
                  </div>

                  <Download size={17} />
                </a>
              )}
            </div>
          )}

          {isDeleted ? (
            <p className="message-deleted-text">
              <X size={13} />
              This message was deleted.
            </p>
          ) : (
            message.content && (
              <p className="message-text">{message.content}</p>
            )
          )}

          <div className="message-bubble-footer">
            <span className="message-time">
              {formatMessageTime(message.created_at)}
            </span>

            {isOwnMessage && !isDeleted && (
              <span className="message-read-indicator">
                <Check size={13} />
              </span>
            )}
          </div>

          {isOwnMessage &&
            !isDeleted &&
            onDelete &&
            showActions && (
              <div className="message-actions">
                <button
                  type="button"
                  title="Delete message"
                  aria-label="Delete message"
                  onClick={handleDelete}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            )}
        </div>
      </div>
    </div>
  )
}

export default MessageBubble
