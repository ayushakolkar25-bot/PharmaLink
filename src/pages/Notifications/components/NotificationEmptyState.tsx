
import {
  Bell,
  Users,
  Search,
  CheckCheck,
  Heart,
  FlaskConical,
  BriefcaseBusiness
} from 'lucide-react'

export type NotificationEmptyType =
  | 'all'
  | 'unread'
  | 'filtered'
  | 'search'
  | 'connections'
  | 'jobs'
  | 'research'

interface NotificationEmptyStateProps {
  type?: NotificationEmptyType
  onAction?: () => void
  searchQuery?: string
}

const emptyStateContent: Record<
  NotificationEmptyType,
  {
    icon: typeof Bell
    title: string
    description: string
    action?: string
  }
> = {
  all: {
    icon: Bell,
    title: 'Your notifications will appear here',
    description:
      'Stay connected with your professional community. Updates about connections, posts, research and opportunities will show up here.'
  },

  unread: {
    icon: CheckCheck,
    title: "You're all caught up!",
    description:
      'You have no unread notifications right now. Check back later for new activity.'
  },

  filtered: {
    icon: Heart,
    title: 'Nothing to show here',
    description:
      'There are no notifications in this category yet. Explore other activities to stay updated.'
  },

  search: {
    icon: Search,
    title: 'No results found',
    description:
      'We could not find any notifications matching your search. Try a different name or keyword.'
  },

  connections: {
    icon: Users,
    title: 'No connection activity yet',
    description:
      'Connection requests and accepted connections will appear here when your network becomes active.',
    action: 'Discover people'
  },

  jobs: {
    icon: BriefcaseBusiness,
    title: 'No job updates yet',
    description:
      'Job alerts and application updates will appear here when there is activity related to your opportunities.'
  },

  research: {
    icon: FlaskConical,
    title: 'No research updates yet',
    description:
      'Updates about research projects, publications and collaborations will appear here.'
  }
}

function NotificationEmptyState({
  type = 'all',
  onAction,
  searchQuery
}: NotificationEmptyStateProps) {
  const content = emptyStateContent[type]
  const Icon = content.icon

  const description =
    type === 'search' && searchQuery
      ? `We could not find notifications matching "${searchQuery}". Try another name or keyword.`
      : content.description

  return (
    <div className="notification-empty-state">
      <div className="notification-empty-icon">
        <Icon size={27} strokeWidth={1.7} />
      </div>

      <h3>{content.title}</h3>

      <p>{description}</p>

      {content.action && onAction && (
        <button
          type="button"
          className="notification-empty-action"
          onClick={onAction}
        >
          <Users size={15} />
          {content.action}
        </button>
      )}
    </div>
  )
}

export default NotificationEmptyState
