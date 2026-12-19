
import { supabase } from '../../../lib/supabase'

// ==========================================
// TYPES
// ==========================================

export type NotificationType =
  | 'connection_request'
  | 'connection_accepted'
  | 'post_like'
  | 'post_comment'
  | 'post_share'
  | 'post_mention'
  | 'new_follower'
  | 'job_update'
  | 'job_application'
  | 'research_update'
  | 'collaboration'
  | 'system'
  | string

export interface Notification {
  id: string
  recipient_id: string
  actor_id: string | null
  type: NotificationType
  message: string
  entity_type: string | null
  entity_id: string | null
  is_read: boolean
  created_at: string

  // Joined actor profile information
  actor?: {
    id: string
    full_name: string | null
    avatar_url: string | null
    headline: string | null
  } | null
}

export interface NotificationResult {
  notifications: Notification[]
  total: number
  unreadCount: number
}

// ==========================================
// GET CURRENT USER
// ==========================================

const getCurrentUserId = async (): Promise<string> => {
  const {
    data: { user },
    error
  } = await supabase.auth.getUser()

  if (error) throw error

  if (!user) {
    throw new Error('You must be logged in to access notifications.')
  }

  return user.id
}

// ==========================================
// FETCH NOTIFICATIONS
// ==========================================

export const getNotifications = async (
  limit = 30,
  offset = 0
): Promise<NotificationResult> => {
  const userId = await getCurrentUserId()

  const [
    { data, error, count },
    { count: unreadCount, error: unreadError }
  ] = await Promise.all([
    supabase
      .from('notifications')
      .select('*', { count: 'exact' })
      .eq('recipient_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1),

    supabase
      .from('notifications')
      .select('id', { count: 'exact', head: true })
      .eq('recipient_id', userId)
      .eq('is_read', false)
  ])

  if (error) throw error
  if (unreadError) throw unreadError

  const notifications = (data ?? []) as Notification[]

  // Fetch actor profiles separately.
  // This avoids depending on an implicit foreign-key relationship.

  const actorIds = [
    ...new Set(
      notifications
        .map((notification) => notification.actor_id)
        .filter((id): id is string => Boolean(id))
    )
  ]

  if (actorIds.length > 0) {
    const { data: profiles, error: profileError } = await supabase
      .from('profiles')
      .select('id, full_name, avatar_url, headline')
      .in('id', actorIds)

    if (profileError) throw profileError

    const profileMap = new Map(
      (profiles ?? []).map((profile) => [profile.id, profile])
    )

    notifications.forEach((notification) => {
      notification.actor = notification.actor_id
        ? profileMap.get(notification.actor_id) ?? null
        : null
    })
  }

  return {
    notifications,
    total: count ?? 0,
    unreadCount: unreadCount ?? 0
  }
}

// ==========================================
// GET UNREAD NOTIFICATION COUNT
// ==========================================

export const getUnreadNotificationCount = async (): Promise<number> => {
  const userId = await getCurrentUserId()

  const { count, error } = await supabase
    .from('notifications')
    .select('id', { count: 'exact', head: true })
    .eq('recipient_id', userId)
    .eq('is_read', false)

  if (error) throw error

  return count ?? 0
}

// ==========================================
// MARK SINGLE NOTIFICATION AS READ
// ==========================================

export const markNotificationAsRead = async (
  notificationId: string
): Promise<void> => {
  const { error } = await supabase.rpc('mark_notification_as_read', {
    notification_id: notificationId
  })

  if (error) throw error
}

// ==========================================
// MARK ALL NOTIFICATIONS AS READ
// ==========================================

export const markAllNotificationsAsRead = async (): Promise<void> => {
  const { error } = await supabase.rpc(
    'mark_all_notifications_as_read'
  )

  if (error) throw error
}

// ==========================================
// DELETE NOTIFICATION
// ==========================================

export const deleteNotification = async (
  notificationId: string
): Promise<void> => {
  const userId = await getCurrentUserId()

  const { error } = await supabase
    .from('notifications')
    .delete()
    .eq('id', notificationId)
    .eq('recipient_id', userId)

  if (error) throw error
}

// ==========================================
// DELETE ALL READ NOTIFICATIONS
// ==========================================

export const deleteAllReadNotifications = async (): Promise<void> => {
  const userId = await getCurrentUserId()

  const { error } = await supabase
    .from('notifications')
    .delete()
    .eq('recipient_id', userId)
    .eq('is_read', true)

  if (error) throw error
}

// ==========================================
// REALTIME SUBSCRIPTION
// ==========================================

export const subscribeToNotifications = (
  userId: string,
  onNotification: (notification: Notification) => void
) => {
  return supabase
    .channel(`notifications-${userId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'notifications',
        filter: `recipient_id=eq.${userId}`
      },
      (payload) => {
        onNotification(payload.new as Notification)
      }
    )
    .subscribe()
}

// ==========================================
// UNSUBSCRIBE
// ==========================================

export const unsubscribeFromNotifications = async (
  channel: ReturnType<typeof supabase.channel>
): Promise<void> => {
  await supabase.removeChannel(channel)
}
