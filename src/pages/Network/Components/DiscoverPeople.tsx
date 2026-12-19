
import { useMemo, useState } from 'react'
import {
  Search,
  SlidersHorizontal,
  Users,
  UserPlus,
  //UserCheck,
  //Clock,
  FlaskConical,
} from 'lucide-react'

import type {
  NetworkUser,
  UserRole,
} from './NetworkPersonCard'

import NetworkPersonCard from './NetworkPersonCard'

interface DiscoverPeopleProps {
  people: NetworkUser[]
  connectedUsers: number[]
  followedUsers: number[]
  sentRequests: number[]

  onConnect: (userId: number) => void
  onCancelRequest: (userId: number) => void
  onToggleFollow: (userId: number) => void
  onViewProfile?: (userId: number) => void
}

type RoleFilter = 'All' | UserRole

export default function DiscoverPeople({
  people,
  connectedUsers,
  followedUsers,
  sentRequests,
  onConnect,
  onCancelRequest,
  onToggleFollow,
  onViewProfile,
}: DiscoverPeopleProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRole, setSelectedRole] =
    useState<RoleFilter>('All')

  const filteredPeople = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return people.filter((person) => {
      const matchesSearch =
        !query ||
        [
          person.name,
          person.designation,
          person.institution,
          person.location,
          person.headline,
          person.role,
          ...person.interests,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query)

      const matchesRole =
        selectedRole === 'All' ||
        person.role === selectedRole

      return matchesSearch && matchesRole
    })
  }, [people, searchQuery, selectedRole])

  return (
    <section className="discover-people-section">
      {/* Header */}

      <div className="discover-people-header">
        <div>
          <h2>Discover Professionals</h2>
          <p>
            Find pharmacy students, faculty, researchers,
            and professionals to grow your network.
          </p>
        </div>

        <div className="discover-people-count">
          <Users size={17} />
          {filteredPeople.length} people
        </div>
      </div>

      {/* Search and Filters */}

      <div className="discover-people-toolbar">
        <div className="discover-people-search">
          <Search size={17} />

          <input
            type="search"
            placeholder="Search by name, institution, or research area..."
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
            aria-label="Search professionals"
          />
        </div>

        <div className="discover-people-filter">
          <SlidersHorizontal size={16} />

          <select
            value={selectedRole}
            onChange={(event) =>
              setSelectedRole(event.target.value as RoleFilter)
            }
            aria-label="Filter by professional role"
          >
            <option value="All">All Roles</option>
            <option value="Student">Students</option>
            <option value="Faculty">Faculty</option>
            <option value="Researcher">Researchers</option>
            <option value="Professional">Professionals</option>
          </select>
        </div>
      </div>

      {/* Results */}

      {filteredPeople.length > 0 ? (
        <>
          <div className="discover-people-results">
            Showing {filteredPeople.length}{' '}
            {filteredPeople.length === 1
              ? 'professional'
              : 'professionals'}
          </div>

          <div className="network-people-list">
            {filteredPeople.map((person) => (
              <NetworkPersonCard
                key={person.id}
                user={person}
                activeTab="Discover"
                isConnected={connectedUsers.includes(person.id)}
                isFollowing={followedUsers.includes(person.id)}
                isPending={sentRequests.includes(person.id)}
                onConnect={onConnect}
                onCancelRequest={onCancelRequest}
                onToggleFollow={onToggleFollow}
                onViewProfile={onViewProfile}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="network-empty-state">
          <div className="network-empty-icon">
            <FlaskConical size={24} />
          </div>

          <h3>No professionals found</h3>

          <p>
            Try another name, institution, research area,
            or professional role.
          </p>

          {(searchQuery || selectedRole !== 'All') && (
            <button
              type="button"
              className="network-action-button network-action-secondary"
              onClick={() => {
                setSearchQuery('')
                setSelectedRole('All')
              }}
            >
              Clear Filters
            </button>
          )}
        </div>
      )}

      {/* Discovery Information */}

      <div className="discover-people-note">
        <div className="discover-people-note-icon">
          <UserPlus size={18} />
        </div>

        <div>
          <h4>Build meaningful professional connections</h4>
          <p>
            Connect with people to establish mutual professional
            relationships, or follow their profiles to keep up
            with their public activities.
          </p>
        </div>
      </div>
    </section>
  )
}
