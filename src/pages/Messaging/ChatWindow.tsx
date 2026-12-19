
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MessageCircle,
  AlertCircle,
  LoaderCircle
} from 'lucide-react'

import { supabase } from '../../lib/supabase'

import {
  getMessages,
  sendMessage,
  deleteMessage,
  markConversationAsRead,
  subscribeToMessages,
  unsubscribeFromMessages,
  type Message
} from './Services/messagingService'

import ChatHeader, { type ChatHeaderData } from './components/ChatHeader'
import MessageBubble, {
  type MessageBubbleData
} from './components/MessageBubble'
import MessageInput from './components/MessageInput'

interface ChatWindowProps {
  conversationId: string | null
}

interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  headline: string | null
}

function ChatWindow({ conversationId }: ChatWindowProps) {
  const navigate = useNavigate()

  const [messages, setMessages] = useState<Message[]>([])
  const [currentUserId, setCurrentUserId] = useState('')
  const [conversation, setConversation] =
    useState<ChatHeaderData | null>(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [sending, setSending] = useState(false)
  const [profiles, setProfiles] = useState<Record<string, Profile>>({})

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const activeConversationRef = useRef(conversationId)

  useEffect(() => {
    activeConversationRef.current = conversationId
  }, [conversationId])

  // ==========================================
  // LOAD CURRENT USER
  // ==========================================

  useEffect(() => {
    let active = true

    const loadCurrentUser = async () => {
      const {
        data: { user },
        error
      } = await supabase.auth.getUser()

      if (!active) return

      if (error) {
        setError(error.message)
        return
      }

      setCurrentUserId(user?.id ?? '')
    }

    void loadCurrentUser()

    return () => {
      active = false
    }
  }, [])

  // ==========================================
  // LOAD CONVERSATION INFORMATION
  // ==========================================

  const loadConversation = useCallback(async () => {
    if (!conversationId) return

    const { data, error } = await supabase
      .from('conversations')
      .select(`
        *,
        conversation_participants (
          user_id
        )
      `)
      .eq('id', conversationId)
      .single()

    if (error) throw error

    const otherParticipant = data.conversation_participants.find(
      (participant: { user_id: string }) =>
        participant.user_id !== currentUserId
    )

    if (!otherParticipant) {
      setConversation({
        id: data.id,
        name: data.title || 'Group conversation',
        initials: 'GR',
        isGroup: true,
        participantCount: data.conversation_participants.length
      })
      return
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, full_name, avatar_url, headline')
      .eq('id', otherParticipant.user_id)
      .single()

    if (profileError) throw profileError

    const name = profile.full_name || 'PharmaLink member'

    setProfiles((previous) => ({
      ...previous,
      [profile.id]: profile
    }))

    setConversation({
      id: data.id,
      name,
      initials: name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part: string) => part[0])
        .join('')
        .toUpperCase(),
      avatarUrl: profile.avatar_url,
      headline: profile.headline || 'PharmaLink member',
      isGroup: false,
      isOnline: false
    })
  }, [conversationId, currentUserId])

  // ==========================================
  // LOAD MESSAGE HISTORY
  // ==========================================

  const loadMessages = useCallback(async () => {
    if (!conversationId) return

    setLoading(true)
    setError(null)

    try {
      const [messageData] = await Promise.all([
        getMessages(conversationId),
        loadConversation(),
        markConversationAsRead(conversationId)
      ])

      if (activeConversationRef.current !== conversationId) return

      setMessages(messageData)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load conversation.'
      )
    } finally {
      if (activeConversationRef.current === conversationId) {
        setLoading(false)
      }
    }
  }, [conversationId, loadConversation])

  // ==========================================
  // INITIAL LOAD AND REALTIME
  // ==========================================

  useEffect(() => {
    if (!conversationId || !currentUserId) return

    let active = true

    void loadMessages()

    const channel = subscribeToMessages(
      conversationId,
      (incomingMessage) => {
        if (!active) return

        setMessages((previous) => {
          if (previous.some((item) => item.id === incomingMessage.id)) {
            return previous
          }

          return [...previous, incomingMessage]
        })

        if (incomingMessage.sender_id !== currentUserId) {
          void markConversationAsRead(conversationId)
        }
      }
    )

    return () => {
      active = false
      void unsubscribeFromMessages(channel)
    }
  }, [conversationId, currentUserId, loadMessages])

  // ==========================================
  // FETCH MESSAGE SENDER PROFILES
  // ==========================================

  useEffect(() => {
    if (messages.length === 0) return

    const missingIds = [
      ...new Set(
        messages
          .map((message) => message.sender_id)
          .filter((id) => !profiles[id])
      )
    ]

    if (missingIds.length === 0) return

    let active = true

    const loadProfiles = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, avatar_url, headline')
        .in('id', missingIds)

      if (error || !active) return

      setProfiles((previous) => {
        const updated = { ...previous }

        ;(data ?? []).forEach((profile) => {
          updated[profile.id] = profile
        })

        return updated
      })
    }

    void loadProfiles()

    return () => {
      active = false
    }
  }, [messages, profiles])

  // ==========================================
  // AUTO SCROLL
  // ==========================================

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end'
    })
  }, [messages])

  // ==========================================
  // SEND MESSAGE
  // ==========================================

  const handleSendMessage = async (
    content: string,
    attachment?: File
  ) => {
    if (!conversationId) return

    setSending(true)

    try {
      let attachmentUrl: string | null = null
      let attachmentType: string | null = null

      if (attachment) {
        const fileExtension = attachment.name.split('.').pop() || 'file'

        const filePath =
          `${currentUserId}/${conversationId}/${crypto.randomUUID()}.${fileExtension}`

        const { error: uploadError } = await supabase.storage
          .from('message-attachments')
          .upload(filePath, attachment, {
            cacheControl: '3600',
            upsert: false
          })

        if (uploadError) throw uploadError

        const { data: signedUrlData, error: signedUrlError } =
          await supabase.storage
            .from('message-attachments')
            .createSignedUrl(filePath, 60 * 60 * 24 * 7)

        if (signedUrlError) throw signedUrlError

        attachmentUrl = signedUrlData.signedUrl
        attachmentType = attachment.type
      }

      const newMessage = await sendMessage({
        conversation_id: conversationId,
        content,
        attachment_url: attachmentUrl,
        attachment_type: attachmentType
      })

      setMessages((previous) => {
        if (previous.some((item) => item.id === newMessage.id)) {
          return previous
        }

        return [...previous, newMessage]
      })

      await markConversationAsRead(conversationId)
    } catch (err) {
      throw err
    } finally {
      setSending(false)
    }
  }

  // ==========================================
  // DELETE MESSAGE
  // ==========================================

  const handleDeleteMessage = async (messageId: string) => {
    try {
      await deleteMessage(messageId)

      setMessages((previous) =>
        previous.map((message) =>
          message.id === messageId
            ? {
                ...message,
                content: 'This message was deleted.',
                deleted_at: new Date().toISOString()
              }
            : message
        )
      )
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to delete message.'
      )
    }
  }

  // ==========================================
  // EMPTY STATE
  // ==========================================

  if (!conversationId) {
    return (
      <section className="chat-window-empty">
        <div className="chat-empty-icon">
          <MessageCircle size={34} />
        </div>

        <h2>Your conversations</h2>

        <p>
          Select a conversation from the list or start a new conversation
          with another PharmaLink member.
        </p>
      </section>
    )
  }

  // ==========================================
  // MAIN CHAT WINDOW
  // ==========================================

  const formattedMessages: MessageBubbleData[] = messages.map(
    (message) => ({
      ...message,
      senderName:
        profiles[message.sender_id]?.full_name || 'PharmaLink member',
      senderAvatar: profiles[message.sender_id]?.avatar_url || null
    })
  )

  return (
    <section className="chat-window">
      {conversation && (
        <ChatHeader
          conversation={conversation}
          onViewProfile={() => {
            const otherProfile = Object.values(profiles).find(
              (profile) => profile.id !== currentUserId
            )

            if (otherProfile) {
              navigate(`/network/${otherProfile.id}`)
            }
          }}
        />
      )}

      <div className="chat-messages-container">
        {loading && (
          <div className="chat-window-loading">
            <LoaderCircle size={25} className="chat-loading-spinner" />
            <span>Loading messages...</span>
          </div>
        )}

        {!loading && error && (
          <div className="chat-window-error">
            <AlertCircle size={24} />
            <p>{error}</p>

            <button
              type="button"
              onClick={() => void loadMessages()}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && messages.length === 0 && (
          <div className="chat-no-messages">
            <MessageCircle size={28} />

            <h3>Start the conversation</h3>

            <p>
              Send a message to begin connecting professionally.
            </p>
          </div>
        )}

        {!loading &&
          formattedMessages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isOwnMessage={message.sender_id === currentUserId}
              showSender={Boolean(conversation?.isGroup)}
              onDelete={handleDeleteMessage}
            />
          ))}

        <div ref={messagesEndRef} />
      </div>

      <MessageInput
        onSend={handleSendMessage}
        disabled={!currentUserId || sending}
        placeholder="Write a message..."
      />
    </section>
  )
}

export default ChatWindow
