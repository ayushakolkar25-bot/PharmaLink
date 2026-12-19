
import type { ReactNode } from 'react'
import {
  Building2,
  MapPin,
  Users,
  UserPlus,
  UserCheck,
  UserMinus,
  Check,
  Clock,
  X,
  GraduationCap,
  FlaskConical,
  BriefcaseBusiness,
} from 'lucide-react'

import '../MyNetwork.css'

export type NetworkTab =
  | 'Discover'
  | 'My Connections'
  | 'Invitations'
  | 'Following'
  | 'Followers'

export type UserRole =
  | 'Student'
  | 'Faculty'
  | 'Researcher'
  | 'Professional'

export interface NetworkUser {
  id: number
  name: string
  initials: string
  role: UserRole
  designation: string
  institution: string
  location: string
  headline: string
  interests: string[]
  mutualConnections: number
  verified?: boolean
}

interface NetworkPersonCardProps {
  user: NetworkUser
  activeTab: NetworkTab

  isConnected?: boolean
  isFollowing?: boolean
  isPending?: boolean

  onConnect?: (userId: number) => void
  onCancelRequest?: (userId: number) => void
  onAcceptRequest?: (userId: number) => void
  onIgnoreRequest?: (userId: number) => void
  onToggleFollow?: (userId: number) => void
  onViewProfile?: (userId: number) => void
}

const getRoleIcon = (role: UserRole): ReactNode => {
  switch (role) {
    case 'Student':
      return <GraduationCap size={13} />

    case 'Faculty':
      return <Building2 size={13} />

    case 'Researcher':
      return <FlaskConical size={13} />

    case 'Professional':
      return <BriefcaseBusiness size={13} />
  }
}

export default function NetworkPersonCard({
  user,
  activeTab,
  isConnected = false,
  isFollowing = false,
  isPending = false,
  onConnect,
  onCancelRequest,
  onAcceptRequest,
  onIgnoreRequest,
  onToggleFollow,
  onViewProfile,
}: NetworkPersonCardProps) {
  const handleConnect = () => {
    onConnect?.(user.id)
  }

  const handleCancelRequest = () => {
    onCancelRequest?.(user.id)
  }

  const handleAcceptRequest = () => {
    onAcceptRequest?.(user.id)
  }

  const handleIgnoreRequest = () => {
    onIgnoreRequest?.(user.id)
  }

  const handleToggleFollow = () => {
    onToggleFollow?.(user.id)
  }

  const handleViewProfile = () => {
    onViewProfile?.(user.id)
  }

  const renderFollowButton = () => {
    return (
      <button
        type="button"
        className={
          isFollowing
            ? 'network-action-button network-action-secondary'
            : 'network-action-button network-action-primary'
        }
        onClick={handleToggleFollow}
        disabled={!onToggleFollow}
        aria-label={
          isFollowing
            ? `Unfollow ${user.name}`
            : `Follow ${user.name}`
        }
      >
        {isFollowing ? (
          <>
            <UserMinus size={15} />
            Following
          </>
        ) : (
          <>
            <UserPlus size={15} />
            Follow
          </>
        )}
      </button>
    )
  }

  const renderActions = () => {
    if (activeTab === 'Invitations') {
      return (
        <>
          <button
            type="button"
            className="network-action-button network-action-primary"
            onClick={handleAcceptRequest}
            disabled={!onAcceptRequest}
          >
            <Check size={15} />
            Accept
          </button>

          <button
            type="button"
            className="network-action-button network-action-danger"
            onClick={handleIgnoreRequest}
            disabled={!onIgnoreRequest}
          >
            <X size={15} />
            Ignore
          </button>
        </>
      )
    }

    if (activeTab === 'My Connections') {
      return (
        <>
          <span
            className="network-action-button network-action-connected"
          >
            <UserCheck size={15} />
            Connected
          </span>

          {renderFollowButton()}
        </>
      )
    }

    if (
      activeTab === 'Following' ||
      activeTab === 'Followers'
    ) {
      return (
        <>
          {renderFollowButton()}

          {isConnected && (
            <span
              className="network-action-button network-action-connected"
            >
              <UserCheck size={15} />
              Connected
            </span>
          )}
        </>
      )
    }

    return (
      <>
        {isConnected ? (
          <span
            className="network-action-button network-action-connected"
          >
            <UserCheck size={15} />
            Connected
          </span>
        ) : isPending ? (
          <button
            type="button"
            className="network-action-button network-action-pending"
            onClick={handleCancelRequest}
            disabled={!onCancelRequest}
            title="Cancel connection request"
          >
            <Clock size={15} />
            Pending
          </button>
        ) : (
          <button
            type="button"
            className="network-action-button network-action-secondary"
            onClick={handleConnect}
            disabled={!onConnect}
          >
            <Users size={15} />
            Connect
          </button>
        )}

        {renderFollowButton()}
      </>
    )
  }

  return (
    <article className="network-person-card">
      {/* Avatar */}

      <div
        className="network-person-avatar"
        aria-hidden="true"
      >
        {user.initials}
      </div>

      {/* Profile Information */}

      <div className="network-person-content">
        <div className="network-person-heading">
          {onViewProfile ? (
            <button
              type="button"
              onClick={handleViewProfile}
              className="network-person-name"
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
              }}
            >
              {user.name}
            </button>
          ) : (
            <h3 className="network-person-name">
              {user.name}
            </h3>
          )}

          {user.verified && (
            <span
              className="network-verified-icon"
              title="Verified profile"
              aria-label="Verified profile"
            >
              <Check size={11} strokeWidth={3} />
            </span>
          )}
        </div>

        <p className="network-person-designation">
          {user.designation}
        </p>

        <p className="network-person-headline">
          {user.headline}
        </p>

        {/* Institution and Location */}

        <div className="network-person-meta">
          <span className="network-person-meta-item">
            {getRoleIcon(user.role)}
            {user.role}
          </span>

          <span className="network-person-meta-item">
            <Building2 size={13} />
            {user.institution}
          </span>

          <span className="network-person-meta-item">
            <MapPin size={13} />
            {user.location}
          </span>
        </div>

        {/* Research Interests */}

        {user.interests.length > 0 && (
          <div className="network-person-interests">
            {user.interests.map((interest) => (
              <span
                key={interest}
                className="network-interest-tag"
              >
                {interest}
              </span>
            ))}
          </div>
        )}

        {/* Mutual Connections */}

        {user.mutualConnections > 0 && (
          <div className="network-mutual-connections">
            <Users size={13} />
            <span>
              {user.mutualConnections}{' '}
              {user.mutualConnections === 1
                ? 'mutual connection'
                : 'mutual connections'}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}

      <div className="network-person-actions">
        {renderActions()}
      </div>
    </article>
  )
}
