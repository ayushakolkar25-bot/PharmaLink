
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MessageCircle,
  Plus,
  Search,
  RefreshCw,
  AlertCircle,
  X,
  Users
} from 'lucide-react'

import { supabase } from '../../../lib/supabase'

import {
  getMyConversations,
  createDirectConversation,
  type Conversation,
  type Message
} from '../Services/messagingService'

import ConversationItem, {
  type ConversationPreview
} from './ConversationItem'

interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  headline?: string | null
}

interface ConversationListProps {
  activeConversationId: string | null
  onSelectConversation: (conversationId: string) => void
  onConversationCreated?: (conversationId: string) => void
}

interface ConversationData {
  conversation: Conversation
  preview: ConversationPreview
}

function ConversationList({
  activeConversationId,
  onSelectConversation,
  onConversationCreated
}: ConversationListProps) {
  const navigate = useNavigate()

  const [conversations, setConversations] = useState<ConversationData[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [showNewConversation, setShowNewConversation] = useState(false)
  const [connectionSearch, setConnectionSearch] = useState('')
  const [connections, setConnections] = useState<Profile[]>([])
  const [loadingConnections, setLoadingConnections] = useState(false)
  const [connectionError, setConnectionError] = useState('')

  const [creatingConversation, setCreatingConversation] = useState(false)
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)

  // ==========================================
  // LOAD EXISTING CONVERSATIONS
  // ==========================================

  const loadConversations = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true)
    } else {
      setLoading(true)
    }

    setError(null)

    try {
      const {
        data: { user },
        error: authError
      } = await supabase.auth.getUser()

      if (authError) throw authError
      if (!user) throw new Error('Please sign in to view messages.')

      const conversationData = await getMyConversations()

      if (conversationData.length === 0) {
        setConversations([])
        return
      }

      const participantIds = [
        ...new Set(
          conversationData.flatMap((conversation) =>
            conversation.conversation_participants
              .filter((participant) => participant.user_id !== user.id)
              .map((participant) => participant.user_id)
          )
        )
      ]

      let profiles: Profile[] = []

      if (participantIds.length > 0) {
        const { data, error: profileError } = await supabase
          .from('profiles')
          .select('id, full_name, avatar_url, headline')
          .in('id', participantIds)

        if (profileError) throw profileError

        profiles = (data ?? []) as Profile[]
      }

      const profileMap = new Map(
        profiles.map((profile) => [profile.id, profile])
      )

      const formattedConversations = await Promise.all(
        conversationData.map(async (conversation) => {
          const otherParticipants =
            conversation.conversation_participants.filter(
              (participant) => participant.user_id !== user.id
            )

          const otherProfile =
            otherParticipants.length > 0
              ? profileMap.get(otherParticipants[0].user_id)
              : undefined

          const {
            data: latestMessages,
            error: messageError
          } = await supabase
            .from('messages')
            .select('*')
            .eq('conversation_id', conversation.id)
            .is('deleted_at', null)
            .order('created_at', { ascending: false })
            .limit(1)

          if (messageError) throw messageError

          const latestMessage = (latestMessages?.[0] ?? null) as Message | null

          const myMembership =
            conversation.conversation_participants.find(
              (participant) => participant.user_id === user.id
            )

          const {
            count: unreadCount,
            error: unreadError
          } = await supabase
            .from('messages')
            .select('id', { count: 'exact', head: true })
            .eq('conversation_id', conversation.id)
            .neq('sender_id', user.id)
            .is('deleted_at', null)
            .gt(
              'created_at',
              myMembership?.last_read_at ??
                '1970-01-01T00:00:00.000Z'
            )

          if (unreadError) throw unreadError

          const name = conversation.is_group
            ? conversation.title || 'Group conversation'
            : otherProfile?.full_name || 'PharmaLink member'

          const initials = name
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0])
            .join('')
            .toUpperCase()

          const preview: ConversationPreview = {
            id: conversation.id,
            name,
            initials,
            avatarUrl: conversation.is_group
              ? null
              : otherProfile?.avatar_url,
            headline: conversation.is_group
              ? `${otherParticipants.length + 1} participants`
              : otherProfile?.headline || 'PharmaLink member',
            lastMessage: latestMessage?.content || '',
            lastMessageTime: latestMessage?.created_at,
            lastMessageSenderId: latestMessage?.sender_id,
            currentUserId: user.id,
            unreadCount: unreadCount ?? 0,
            isGroup: conversation.is_group
          }

          return {
            conversation: {
              ...conversation,
              last_message: latestMessage,
              unread_count: unreadCount ?? 0
            },
            preview
          }
        })
      )

      formattedConversations.sort((a, b) => {
        const dateA = new Date(
          a.conversation.last_message?.created_at ??
            a.conversation.updated_at
        ).getTime()

        const dateB = new Date(
          b.conversation.last_message?.created_at ??
            b.conversation.updated_at
        ).getTime()

        return dateB - dateA
      })

      setConversations(formattedConversations)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load conversations.'
      )
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    void loadConversations()

    const channel = supabase
      .channel('messaging-conversation-list')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'messages'
        },
        () => {
          void loadConversations(true)
        }
      )
      .subscribe()

    return () => {
      void supabase.removeChannel(channel)
    }
  }, [loadConversations])

  // ==========================================
  // LOAD ACCEPTED CONNECTIONS
  // ==========================================

  const loadAcceptedConnections = async () => {
    setLoadingConnections(true)
    setConnectionError('')
    setConnections([])
    setConnectionSearch('')

    try {
      const {
        data: { user },
        error: authError
      } = await supabase.auth.getUser()

      if (authError) throw authError
      if (!user) throw new Error('Please sign in first.')

      const { data: acceptedConnections, error: connectionError } =
        await supabase
          .from('connections')
          .select('requester_id, recipient_id')
          .eq('status', 'accepted')
          .or(
            `requester_id.eq.${user.id},recipient_id.eq.${user.id}`
          )

      if (connectionError) throw connectionError

      const connectedUserIds = [
        ...new Set(
          (acceptedConnections ?? []).map((connection) =>
            connection.requester_id === user.id
              ? connection.recipient_id
              : connection.requester_id
          )
        )
      ]

      if (connectedUserIds.length === 0) {
        setConnections([])
        return
      }

      const { data: profiles, error: profileError } = await supabase
        .from('profiles')
        .select('id, full_name, avatar_url, headline')
        .in('id', connectedUserIds)
        .order('full_name', { ascending: true })

      if (profileError) throw profileError

      setConnections((profiles ?? []) as Profile[])
    } catch (err) {
      setConnectionError(
        err instanceof Error
          ? err.message
          : 'Unable to load your connections.'
      )
    } finally {
      setLoadingConnections(false)
    }
  }

  // ==========================================
  // OPEN NEW CONVERSATION PANEL
  // ==========================================

  const openNewConversation = () => {
    setShowNewConversation(true)
    void loadAcceptedConnections()
  }

  const closeNewConversation = () => {
    setShowNewConversation(false)
    setConnectionSearch('')
    setConnectionError('')
    setSelectedUserId(null)
  }

  // ==========================================
  // FILTER CONNECTIONS
  // ==========================================

  const filteredConnections = useMemo(() => {
    const query = connectionSearch.trim().toLowerCase()

    if (!query) return connections

    return connections.filter((profile) =>
      (profile.full_name ?? '').toLowerCase().includes(query) ||
      (profile.headline ?? '').toLowerCase().includes(query)
    )
  }, [connections, connectionSearch])

  // ==========================================
  // START CONVERSATION
  // ==========================================

  const handleStartConversation = async (userId: string) => {
    if (!userId || creatingConversation) return

    setSelectedUserId(userId)
    setCreatingConversation(true)
    setConnectionError('')

    try {
      const conversationId = await createDirectConversation(userId)

      closeNewConversation()

      await loadConversations(true)

      if (onConversationCreated) {
        onConversationCreated(conversationId)
      } else {
        onSelectConversation(conversationId)
      }
    } catch (err) {
      setConnectionError(
        err instanceof Error
          ? err.message
          : 'Unable to start conversation.'
      )
    } finally {
      setCreatingConversation(false)
      setSelectedUserId(null)
    }
  }

  // ==========================================
  // FILTER EXISTING CONVERSATIONS
  // ==========================================

  const filteredConversations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    if (!query) return conversations

    return conversations.filter(({ preview }) =>
      preview.name.toLowerCase().includes(query) ||
      (preview.headline ?? '').toLowerCase().includes(query) ||
      (preview.lastMessage ?? '').toLowerCase().includes(query)
    )
  }, [conversations, searchQuery])

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <section className="conversation-list">

      {/* HEADER */}

      <div className="conversation-list-header">
        <div>
          <h2>Messages</h2>
          <p>Your conversations</p>
        </div>

        <div className="conversation-list-header-actions">
          <button
            type="button"
            className="conversation-list-icon-button"
            onClick={openNewConversation}
            aria-label="Start new conversation"
            title="New conversation"
          >
            <Plus size={19} />
          </button>

          <button
            type="button"
            className="conversation-list-icon-button"
            onClick={() => void loadConversations(true)}
            disabled={refreshing}
            aria-label="Refresh conversations"
            title="Refresh"
          >
            <RefreshCw
              size={16}
              className={refreshing ? 'conversation-refreshing' : ''}
            />
          </button>
        </div>
      </div>

      {/* NEW CONVERSATION PANEL */}

      {showNewConversation && (
        <div className="conversation-new-form">

          <div className="conversation-new-form-header">
            <div>
              <strong>New conversation</strong>
              <p>Choose someone from your connections</p>
            </div>

            <button
              type="button"
              onClick={closeNewConversation}
              aria-label="Close"
            >
              <X size={17} />
            </button>
          </div>

          {/* CONNECTION SEARCH */}

          {connections.length > 0 && (
            <div className="conversation-connection-search">
              <Search size={16} />

              <input
                type="text"
                placeholder="Search your connections..."
                value={connectionSearch}
                onChange={(event) =>
                  setConnectionSearch(event.target.value)
                }
              />

              {connectionSearch && (
                <button
                  type="button"
                  onClick={() => setConnectionSearch('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          )}

          {/* CONNECTION LOADING */}

          {loadingConnections && (
            <div className="conversation-connections-loading">
              <span className="conversation-list-loader" />
              <p>Loading your connections...</p>
            </div>
          )}

          {/* CONNECTION ERROR */}

          {!loadingConnections && connectionError && (
            <div className="conversation-connection-error">
              <AlertCircle size={17} />
              <p>{connectionError}</p>
              <button
                type="button"
                onClick={() => void loadAcceptedConnections()}
              >
                Retry
              </button>
            </div>
          )}

          {/* NO CONNECTIONS */}

          {!loadingConnections &&
            !connectionError &&
            connections.length === 0 && (
              <div className="conversation-no-connections">
                <div className="conversation-no-connections-icon">
                  <Users size={24} />
                </div>

                <h3>No connections yet</h3>

                <p>
                  You need an accepted connection to start a conversation.
                  Discover pharmacy students, researchers and professionals
                  to grow your network.
                </p>

                <button
                  type="button"
                  onClick={() => navigate('/network')}
                >
                  <Users size={15} />
                  Discover People
                </button>
              </div>
            )}

          {/* CONNECTION SEARCH EMPTY */}

          {!loadingConnections &&
            !connectionError &&
            connections.length > 0 &&
            filteredConnections.length === 0 && (
              <div className="conversation-connections-empty">
                <Search size={22} />
                <p>No connections match your search.</p>
              </div>
            )}

          {/* CONNECTION RESULTS */}

          {!loadingConnections &&
            !connectionError &&
            filteredConnections.length > 0 && (
              <div className="conversation-connection-results">

                <div className="conversation-connection-results-label">
                  Your connections
                  <span>{filteredConnections.length}</span>
                </div>

                {filteredConnections.map((profile) => {
                  const name = profile.full_name || 'PharmaLink member'

                  const initials = name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join('')
                    .toUpperCase()

                  const isSelected = selectedUserId === profile.id

                  return (
                    <button
                      type="button"
                      key={profile.id}
                      className="conversation-connection-option"
                      onClick={() => void handleStartConversation(profile.id)}
                      disabled={creatingConversation}
                    >
                      {profile.avatar_url ? (
                        <img
                          src={profile.avatar_url}
                          alt={name}
                          className="conversation-connection-avatar"
                        />
                      ) : (
                        <span className="conversation-connection-avatar conversation-connection-initials">
                          {initials}
                        </span>
                      )}

                      <span className="conversation-connection-info">
                        <strong>{name}</strong>
                        <small>
                          {profile.headline || 'PharmaLink member'}
                        </small>
                      </span>

                      <span className="conversation-connection-action">
                        {isSelected ? 'Opening...' : 'Message'}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
        </div>
      )}

      {/* EXISTING CONVERSATION SEARCH */}

      {!showNewConversation && (
        <div className="conversation-list-search">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>
      )}

      {/* EXISTING CONVERSATIONS */}

      {!showNewConversation && (
        <div className="conversation-list-content">

          {loading && (
            <div className="conversation-list-state">
              <span className="conversation-list-loader" />
              <p>Loading conversations...</p>
            </div>
          )}

          {!loading && error && (
            <div className="conversation-list-state conversation-list-error">
              <AlertCircle size={24} />
              <p>{error}</p>

              <button
                type="button"
                onClick={() => void loadConversations()}
              >
                Try again
              </button>
            </div>
          )}

          {!loading &&
            !error &&
            filteredConversations.length === 0 && (
              <div className="conversation-list-state">
                <div className="conversation-list-empty-icon">
                  {searchQuery ? (
                    <Search size={25} />
                  ) : (
                    <MessageCircle size={26} />
                  )}
                </div>

                <h3>
                  {searchQuery
                    ? 'No conversations found'
                    : 'Your inbox is waiting'}
                </h3>

                <p>
                  {searchQuery
                    ? 'Try another name or search term.'
                    : 'Connect with pharmacy students, researchers and professionals. Your conversations will appear here.'}
                </p>

                {!searchQuery && (
                  <button
                    type="button"
                    onClick={openNewConversation}
                  >
                    <Plus size={15} />
                    New conversation
                  </button>
                )}
              </div>
            )}

          {!loading &&
            !error &&
            filteredConversations.length > 0 && (
              <div className="conversation-list-items">
                {filteredConversations.map(({ preview }) => (
                  <ConversationItem
                    key={preview.id}
                    conversation={preview}
                    isActive={activeConversationId === preview.id}
                    onClick={onSelectConversation}
                  />
                ))}
              </div>
            )}
        </div>
      )}
    </section>
  )
}

export default ConversationList
