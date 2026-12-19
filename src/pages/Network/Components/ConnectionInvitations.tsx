
import React from 'react'

interface NetworkUser {
  id: number
  name: string
  initials: string
  role: string
  designation: string
  institution: string
  location: string
  headline: string
  interests: string[]
  mutualConnections: number
  verified?: boolean
}

interface ConnectionInvitationsProps {
  receivedRequests: NetworkUser[]
  sentRequests: NetworkUser[]
  onAccept: (userId: number) => void
  onIgnore: (userId: number) => void
  onCancel: (userId: number) => void
  onViewProfile: (userId: number) => void
}

const ConnectionInvitations: React.FC<ConnectionInvitationsProps> = ({
  receivedRequests,
  sentRequests,
  onAccept,
  onIgnore,
  onCancel,
  onViewProfile,
}) => {
  return (
    <div className="connection-invitations">
      <section>
        <h2>Received Invitations ({receivedRequests.length})</h2>

        {receivedRequests.length === 0 ? (
          <p>No pending invitations.</p>
        ) : (
          receivedRequests.map((user) => (
            <div key={user.id} className="connection-invitation-card">
              <div>
                <h3>{user.name}</h3>
                <p>{user.designation}</p>
                <p>{user.institution}</p>
                <p>{user.location}</p>
                <p>{user.mutualConnections} mutual connections</p>
              </div>

              <div>
                <button onClick={() => onViewProfile(user.id)}>
                  View Profile
                </button>

                <button onClick={() => onAccept(user.id)}>
                  Accept
                </button>

                <button onClick={() => onIgnore(user.id)}>
                  Ignore
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      <section>
        <h2>Sent Invitations ({sentRequests.length})</h2>

        {sentRequests.length === 0 ? (
          <p>You haven't sent any invitations.</p>
        ) : (
          sentRequests.map((user) => (
            <div key={user.id} className="connection-invitation-card">
              <div>
                <h3>{user.name}</h3>
                <p>{user.designation}</p>
                <p>{user.institution}</p>
              </div>

              <div>
                <button onClick={() => onViewProfile(user.id)}>
                  View Profile
                </button>

                <button onClick={() => onCancel(user.id)}>
                  Cancel Request
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  )
}

export default ConnectionInvitations
