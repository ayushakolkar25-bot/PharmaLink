
import { useRef, useState } from 'react'
import {
  Paperclip,
  Send,
  X,
  FileText,
  Image as ImageIcon,
  LoaderCircle
} from 'lucide-react'

interface MessageInputProps {
  onSend: (content: string, attachment?: File) => Promise<void>
  disabled?: boolean
  placeholder?: string
}

function MessageInput({
  onSend,
  disabled = false,
  placeholder = 'Write a message...'
}: MessageInputProps) {
  const [message, setMessage] = useState('')
  const [attachment, setAttachment] = useState<File | null>(null)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAttachment = (file?: File) => {
    if (!file) return

    setError('')

    const maxSize = 10 * 1024 * 1024

    if (file.size > maxSize) {
      setError('File size cannot exceed 10 MB.')
      return
    }

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]

    if (!allowedTypes.includes(file.type)) {
      setError('Only JPG, PNG, WEBP, PDF and Word files are allowed.')
      return
    }

    setAttachment(file)
  }

  const handleSend = async () => {
    if ((!message.trim() && !attachment) || sending || disabled) {
      return
    }

    setSending(true)
    setError('')

    try {
      await onSend(message.trim(), attachment ?? undefined)

      setMessage('')
      setAttachment(null)

      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message.'
      )
    } finally {
      setSending(false)
    }
  }

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void handleSend()
    }
  }

  const isImage = attachment?.type.startsWith('image/')

  return (
    <div className="message-input-container">
      {error && (
        <div className="message-input-error">
          {error}
          <button
            type="button"
            onClick={() => setError('')}
            aria-label="Dismiss error"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {attachment && (
        <div className="message-attachment-preview">
          <div className="message-attachment-preview-icon">
            {isImage ? (
              <ImageIcon size={19} />
            ) : (
              <FileText size={19} />
            )}
          </div>

          <div className="message-attachment-preview-info">
            <strong>{attachment.name}</strong>
            <span>
              {(attachment.size / 1024).toFixed(1)} KB
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setAttachment(null)

              if (fileInputRef.current) {
                fileInputRef.current.value = ''
              }
            }}
            aria-label="Remove attachment"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <div className="message-input-box">
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx"
          hidden
          onChange={(event) => {
            handleAttachment(event.target.files?.[0])
          }}
        />

        <button
          type="button"
          className="message-attachment-button"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || sending}
          aria-label="Attach file"
          title="Attach file"
        >
          <Paperclip size={20} />
        </button>

        <textarea
          className="message-textarea"
          placeholder={placeholder}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled || sending}
          rows={1}
        />

        <button
          type="button"
          className="message-send-button"
          onClick={() => void handleSend()}
          disabled={
            disabled ||
            sending ||
            (!message.trim() && !attachment)
          }
          aria-label="Send message"
          title="Send message"
        >
          {sending ? (
            <LoaderCircle size={19} className="message-send-spinner" />
          ) : (
            <Send size={18} />
          )}
        </button>
      </div>

      <div className="message-input-footer">
        <span>Enter to send · Shift + Enter for a new line</span>
        <span>Maximum attachment size: 10 MB</span>
      </div>
    </div>
  )
}

export default MessageInput
