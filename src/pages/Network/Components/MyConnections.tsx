
import { useMemo, useState } from 'react'
import {
  Search,
  Users,
  UserRound,
  UserMinus,
  MapPin,
  Building2,
  Check,
} from 'lucide-react'

import type { NetworkUser } from './NetworkPersonCard'

interface MyConnectionsProps {
  connections: NetworkUser[]
  onRemoveConnection: (userId: number) => void
  onViewProfile?: (userId: number) => void
}

export default function MyConnections({
  connections,
  onRemoveConnection,
  onViewProfile,
}: MyConnectionsProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredConnections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    if (!query) return connections

    return connections.filter((user) =>
      [
        user.name,
        user.designation,
        user.institution,
        user.location,
        user.headline,
        user.role,
        ...user.interests,
      ]
        .join(' ')
        .toLowerCase()
        .includes(query),
    )
  }, [connections, searchQuery])

  return (
    <section className="my-connections-section">
      {/* Header */}

      <div className="my-connections-header">
        <div>
          <h2>My Connections</h2>
          <p>
            Build and manage your professional network
            across the pharmacy community.
          </p>
        </div>

        <div className="my-connections-count">
          <Users size={17} />
          <span>{connections.length} Connections</span>
        </div>
      </div>

      {/* Search */}

      <div className="my-connections-toolbar">
        <div className="my-connections-search">
          <Search size={17} />

          <input
            type="search"
            placeholder="Search your connections..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Search connections"
          />
        </div>
      </div>

      {/* Connection List */}

      {filteredConnections.length > 0 ? (
        <div className="my-connections-list">
          {filteredConnections.map((user) => (
            <article
              className="my-connection-card"
              key={user.id}
            >
              <div className="my-connection-avatar">
                {user.initials}
              </div>

              <div className="my-connection-info">
                <div className="my-connection-name-row">
                  {onViewProfile ? (
                    <button
                      type="button"
                      className="my-connection-name"
                      onClick={() => onViewProfile(user.id)}
                    >
                      {user.name}
                    </button>
                  ) : (
                    <h3 className="my-connection-name">
                      {user.name}
                    </h3>
                  )}

                  {user.verified && (
                    <span
                      className="my-connection-verified"
                      title="Verified profile"
                    >
                      <Check size={11} strokeWidth={3} />
                    </span>
                  )}
                </div>

                <p className="my-connection-designation">
                  {user.designation}
                </p>

                <p className="my-connection-headline">
                  {user.headline}
                </p>

                <div className="my-connection-meta">
                  <span>
                    <Building2 size={13} />
                    {user.institution}
                  </span>

                  <span>
                    <MapPin size={13} />
                    {user.location}
                  </span>
                </div>

                {user.interests.length > 0 && (
                  <div className="my-connection-interests">
                    {user.interests.slice(0, 3).map((interest) => (
                      <span key={interest}>
                        {interest}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="my-connection-actions">
                <span className="my-connection-status">
                  <Check size={13} />
                  Connected
                </span>

                <button
                  type="button"
                  className="my-connection-remove"
                  onClick={() => onRemoveConnection(user.id)}
                  aria-label={`Remove ${user.name} from connections`}
                  title="Remove connection"
                >
                  <UserMinus size={16} />
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="network-empty-state">
          <div className="network-empty-icon">
            {searchQuery ? (
              <Search size={24} />
            ) : (
              <UserRound size={24} />
            )}
          </div>

          <h3>
            {searchQuery
              ? 'No connections found'
              : 'No connections yet'}
          </h3>

          <p>
            {searchQuery
              ? 'Try searching with another name, institution, or research area.'
              : 'Start connecting with pharmacy students, researchers, faculty, and professionals to grow your network.'}
          </p>
        </div>
      )}
    </section>
  )
}
