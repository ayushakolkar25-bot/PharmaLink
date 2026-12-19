
import {
  Bell,
  Heart,
  AtSign,
  Users,
  BriefcaseBusiness,
  FlaskConical
} from 'lucide-react'

export type NotificationFilterType =
  | 'all'
  | 'my_posts'
  | 'mentions'
  | 'connections'
  | 'jobs'
  | 'research'

interface NotificationFiltersProps {
  activeFilter: NotificationFilterType
  onFilterChange: (filter: NotificationFilterType) => void
  unreadCount?: number
}

const filters: {
  id: NotificationFilterType
  label: string
  icon: typeof Bell
}[] = [
  {
    id: 'all',
    label: 'All',
    icon: Bell
  },
  {
    id: 'my_posts',
    label: 'My Posts',
    icon: Heart
  },
  {
    id: 'mentions',
    label: 'Mentions',
    icon: AtSign
  },
  {
    id: 'connections',
    label: 'Connections',
    icon: Users
  },
  {
    id: 'jobs',
    label: 'Jobs',
    icon: BriefcaseBusiness
  },
  {
    id: 'research',
    label: 'Research',
    icon: FlaskConical
  }
]

function NotificationFilters({
  activeFilter,
  onFilterChange,
  unreadCount = 0
}: NotificationFiltersProps) {
  return (
    <div className="notification-filters">
      <div className="notification-filters-heading">
        <div>
          <h2>Activity</h2>
          <p>Stay updated with your professional network.</p>
        </div>

        {unreadCount > 0 && (
          <span className="notification-unread-count">
            {unreadCount > 99 ? '99+' : unreadCount} unread
          </span>
        )}
      </div>

      <div
        className="notification-filter-list"
        role="tablist"
        aria-label="Filter notifications"
      >
        {filters.map((filter) => {
          const Icon = filter.icon
          const isActive = activeFilter === filter.id

          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`notification-filter-button ${
                isActive ? 'notification-filter-active' : ''
              }`}
              onClick={() => onFilterChange(filter.id)}
            >
              <Icon size={15} strokeWidth={2} />

              <span>{filter.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default NotificationFilters
