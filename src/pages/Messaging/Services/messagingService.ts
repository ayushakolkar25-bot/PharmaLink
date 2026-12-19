
import { supabase } from '../../../lib/supabase'

// ==========================================
// TYPES
// ==========================================

export interface ConversationParticipant {
  id: string
  conversation_id: string
  user_id: string
  joined_at: string
  last_read_at: string | null
}

export interface Conversation {
  id: string
  created_by: string
  is_group: boolean
  title: string
  created_at: string
  updated_at: string
  conversation_participants: ConversationParticipant[]
  last_message?: Message | null
  unread_count?: number
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  attachment_url: string | null
  attachment_type: string | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface SendMessageInput {
  conversation_id: string
  content?: string
  attachment_url?: string | null
  attachment_type?: string | null
}

// ==========================================
// AUTHENTICATION
// ==========================================

async function getCurrentUserId(): Promise<string> {
  const {
    data: { user },
    error
  } = await supabase.auth.getUser()

  if (error) throw error

  if (!user) {
    throw new Error('You must be logged in to use messaging.')
  }

  return user.id
}

// ==========================================
// FETCH CONVERSATIONS
// ==========================================

export async function getMyConversations(): Promise<Conversation[]> {
  const userId = await getCurrentUserId()

  const { data, error } = await supabase
    .from('conversation_participants')
    .select('conversation_id')
    .eq('user_id', userId)

  if (error) throw error

  const conversationIds = [
    ...new Set((data ?? []).map((item) => item.conversation_id))
  ]

  if (conversationIds.length === 0) return []

  const { data: conversations, error: conversationError } =
    await supabase
      .from('conversations')
      .select(`
        *,
        conversation_participants (
          id,
          conversation_id,
          user_id,
          joined_at,
          last_read_at
        )
      `)
      .in('id', conversationIds)
      .order('updated_at', { ascending: false })

  if (conversationError) throw conversationError

  return (conversations ?? []) as Conversation[]
}

// ==========================================
// CREATE DIRECT CONVERSATION
// ==========================================

export async function createDirectConversation(
  otherUserId: string
): Promise<string> {
  const currentUserId = await getCurrentUserId()

  if (!otherUserId || otherUserId === currentUserId) {
    throw new Error('Invalid conversation participant.')
  }

  // Find the current user's existing conversations.
  const { data: ownMemberships, error: ownError } = await supabase
    .from('conversation_participants')
    .select('conversation_id')
    .eq('user_id', currentUserId)

  if (ownError) throw ownError

  const ownIds = [
    ...new Set((ownMemberships ?? []).map((item) => item.conversation_id))
  ]

  // Check whether both users already share a direct conversation.
  if (ownIds.length > 0) {
    const { data: otherMemberships, error: otherError } = await supabase
      .from('conversation_participants')
      .select('conversation_id')
      .eq('user_id', otherUserId)
      .in('conversation_id', ownIds)

    if (otherError) throw otherError

    const sharedIds = [
      ...new Set((otherMemberships ?? []).map((item) => item.conversation_id))
    ]

    if (sharedIds.length > 0) {
      const { data: existing, error: existingError } = await supabase
        .from('conversations')
        .select('id')
        .eq('is_group', false)
        .in('id', sharedIds)
        .limit(1)

      if (existingError) throw existingError

      if (existing && existing.length > 0) {
        return existing[0].id
      }
    }
  }

  // Create a new conversation.
  const { data: conversation, error: createError } = await supabase
    .from('conversations')
    .insert({
      created_by: currentUserId,
      is_group: false,
      title: ''
    })
    .select('id')
    .single()

  if (createError) throw createError

  // Add both users.
  const { error: participantError } = await supabase
    .from('conversation_participants')
    .insert([
      {
        conversation_id: conversation.id,
        user_id: currentUserId
      },
      {
        conversation_id: conversation.id,
        user_id: otherUserId
      }
    ])

  if (participantError) {
    await supabase
      .from('conversations')
      .delete()
      .eq('id', conversation.id)

    throw participantError
  }

  return conversation.id
}

// ==========================================
// FETCH MESSAGES
// ==========================================

export async function getMessages(
  conversationId: string,
  limit = 50
): Promise<Message[]> {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', conversationId)
    .is('deleted_at', null)
    .order('created_at', { ascending: true })
    .limit(limit)

  if (error) throw error

  return (data ?? []) as Message[]
}

// ==========================================
// SEND MESSAGE
// ==========================================

export async function sendMessage(
  input: SendMessageInput
): Promise<Message> {
  const userId = await getCurrentUserId()

  const content = input.content?.trim() ?? ''
  const attachmentUrl = input.attachment_url?.trim() || null

  if (!content && !attachmentUrl) {
    throw new Error('Message cannot be empty.')
  }

  const { data, error } = await supabase
    .from('messages')
    .insert({
      conversation_id: input.conversation_id,
      sender_id: userId,
      content,
      attachment_url: attachmentUrl,
      attachment_type: input.attachment_type ?? null
    })
    .select()
    .single()

  if (error) throw error

  // Update conversation activity.
  await supabase
    .from('conversations')
    .update({ updated_at: new Date().toISOString() })
    .eq('id', input.conversation_id)

  return data as Message
}

// ==========================================
// MARK CONVERSATION AS READ
// ==========================================

export async function markConversationAsRead(
  conversationId: string
): Promise<void> {
  const userId = await getCurrentUserId()

  const { error } = await supabase
    .from('conversation_participants')
    .update({
      last_read_at: new Date().toISOString()
    })
    .eq('conversation_id', conversationId)
    .eq('user_id', userId)

  if (error) throw error
}

// ==========================================
// SOFT DELETE MESSAGE
// ==========================================

export async function deleteMessage(
  messageId: string
): Promise<void> {
  const userId = await getCurrentUserId()

  const { error } = await supabase
    .from('messages')
    .update({
      deleted_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      content: 'This message was deleted.'
    })
    .eq('id', messageId)
    .eq('sender_id', userId)

  if (error) throw error
}

// ==========================================
// REALTIME SUBSCRIPTION
// ==========================================

export function subscribeToMessages(
  conversationId: string,
  onMessage: (message: Message) => void
) {
  return supabase
    .channel(`conversation-${conversationId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `conversation_id=eq.${conversationId}`
      },
      (payload) => {
        onMessage(payload.new as Message)
      }
    )
    .subscribe()
}

// ==========================================
// REMOVE REALTIME SUBSCRIPTION
// ==========================================

export async function unsubscribeFromMessages(
  channel: ReturnType<typeof subscribeToMessages>
): Promise<void> {
  await supabase.removeChannel(channel)
}
