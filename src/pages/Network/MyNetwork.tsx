
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Users,
  UserPlus,
  UserCheck,
  UserRound,
  Send,
  Search,
  FlaskConical,
} from 'lucide-react'

import Header from '../../components/navigation/Header'
import Sidebar from '../../components/navigation/Sidebar'

import NetworkPersonCard, {
  type NetworkTab,
  type NetworkUser,
} from './Components/NetworkPersonCard'

import DiscoverPeople from './Components/DiscoverPeople'
import MyConnections from './Components/MyConnections'
//import ConnectionInvitations from './Components/ConnectionInvitations'

import './MyNetwork.css'

const sampleUsers: NetworkUser[] = [
  {
    id: 1,
    name: 'Dr. Ananya Sharma',
    initials: 'AS',
    role: 'Faculty',
    designation: 'Associate Professor',
    institution: 'Institute of Pharmaceutical Sciences',
    location: 'Delhi, India',
    headline: 'Pharmaceutics | Drug Delivery Systems',
    interests: ['Pharmaceutics', 'Nanotechnology'],
    mutualConnections: 12,
    verified: true,
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    initials: 'RM',
    role: 'Researcher',
    designation: 'PhD Research Scholar',
    institution: 'National Institute of Pharmaceutical Education',
    location: 'Mohali, India',
    headline: 'Pharmacology | Clinical Research',
    interests: ['Pharmacology', 'Clinical Research'],
    mutualConnections: 8,
  },
  {
    id: 3,
    name: 'Priya Nair',
    initials: 'PN',
    role: 'Professional',
    designation: 'Research Associate',
    institution: 'Centre for Herbal Research',
    location: 'Bengaluru, India',
    headline: 'Pharmacognosy | Herbal Formulations',
    interests: ['Pharmacognosy', 'Herbal Medicine'],
    mutualConnections: 5,
  },
  {
    id: 4,
    name: 'Aarav Deshmukh',
    initials: 'AD',
    role: 'Student',
    designation: 'M.Pharm Student',
    institution: 'College of Pharmaceutical Sciences',
    location: 'Pune, India',
    headline: 'Pharmaceutical Chemistry | Analytical Research',
    interests: ['Pharmaceutical Chemistry', 'Research'],
    mutualConnections: 3,
  },
  {
    id: 5,
    name: 'Dr. Kavita Patel',
    initials: 'KP',
    role: 'Faculty',
    designation: 'Professor',
    institution: 'School of Pharmacy',
    location: 'Ahmedabad, India',
    headline: 'Pharmacology | Drug Safety',
    interests: ['Pharmacology', 'Pharmacovigilance'],
    mutualConnections: 18,
    verified: true,
  },
  {
    id: 6,
    name: 'Siddharth Joshi',
    initials: 'SJ',
    role: 'Student',
    designation: 'B.Pharm Student',
    institution: 'Pharmacy College',
    location: 'Jaipur, India',
    headline: 'Pharmaceutical Sciences | Research Enthusiast',
    interests: ['Pharmaceutics', 'Pharmacology'],
    mutualConnections: 4,
  },
]

const tabs: {
  label: NetworkTab
  icon: typeof Users
}[] = [
  { label: 'Discover', icon: Search },
  { label: 'My Connections', icon: Users },
  { label: 'Invitations', icon: UserPlus },
  { label: 'Following', icon: Send },
  { label: 'Followers', icon: UserCheck },
]

function MyNetwork() {
  const navigate = useNavigate()

  const [activeTab, setActiveTab] =
    useState<NetworkTab>('Discover')

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRole, setSelectedRole] = useState('All')

  const [followedUsers, setFollowedUsers] = useState<number[]>([
    3,
    5,
  ])

  const [connectedUsers, setConnectedUsers] = useState<number[]>([
    2,
  ])

  const [sentRequests, setSentRequests] = useState<number[]>([])

  const [receivedRequests, setReceivedRequests] = useState<
    number[]
  >([1, 4])

  const [followers] = useState<number[]>([1, 3, 5])

  // =========================================
  // DERIVED USER LISTS
  // =========================================

 // const receivedUsers = useMemo(
  //  () =>
   //   sampleUsers.filter((user) =>
    //    receivedRequests.includes(user.id),
  //    ),
  //  [receivedRequests],
 // )

 // const sentUsers = useMemo(
   // () =>
    //  sampleUsers.filter((user) =>
    //    sentRequests.includes(user.id),
    //  ),
  //  [sentRequests],
 // )

  const connectionUsers = useMemo(
    () =>
      sampleUsers.filter((user) =>
        connectedUsers.includes(user.id),
      ),
    [connectedUsers],
  )

  const discoverableUsers = useMemo(
    () =>
      sampleUsers.filter(
        (user) =>
          !connectedUsers.includes(user.id) &&
          !receivedRequests.includes(user.id) &&
          !sentRequests.includes(user.id),
      ),
    [connectedUsers, receivedRequests, sentRequests],
  )

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return sampleUsers.filter((user) => {
      const matchesSearch =
        !query ||
        [
          user.name,
          user.designation,
          user.institution,
          user.headline,
          user.location,
          user.role,
          ...user.interests,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query)

      const matchesRole =
        selectedRole === 'All' ||
        user.role === selectedRole

      const matchesTab =
        activeTab === 'Following'
          ? followedUsers.includes(user.id)
          : activeTab === 'Followers'
            ? followers.includes(user.id)
            : false

      return matchesSearch && matchesRole && matchesTab
    })
  }, [
    activeTab,
    searchQuery,
    selectedRole,
    followedUsers,
    followers,
  ])

  // =========================================
  // CONNECTION REQUEST ACTIONS
  // =========================================

  const sendConnectionRequest = (userId: number) => {
    setSentRequests((previous) =>
      previous.includes(userId)
        ? previous
        : [...previous, userId],
    )
  }

  const cancelConnectionRequest = (userId: number) => {
    setSentRequests((previous) =>
      previous.filter((id) => id !== userId),
    )
  }

  const acceptConnectionRequest = (userId: number) => {
    setConnectedUsers((previous) =>
      previous.includes(userId)
        ? previous
        : [...previous, userId],
    )

    setReceivedRequests((previous) =>
      previous.filter((id) => id !== userId),
    )
  }

  const ignoreConnectionRequest = (userId: number) => {
    setReceivedRequests((previous) =>
      previous.filter((id) => id !== userId),
    )
  }

  const removeConnection = (userId: number) => {
    setConnectedUsers((previous) =>
      previous.filter((id) => id !== userId),
    )
  }

  // =========================================
  // FOLLOW ACTION
  // =========================================

  const toggleFollow = (userId: number) => {
    setFollowedUsers((previous) =>
      previous.includes(userId)
        ? previous.filter((id) => id !== userId)
        : [...previous, userId],
    )
  }

  // =========================================
  // NAVIGATION
  // =========================================

  const viewProfile = (userId: number) => {
    navigate(`/network/${userId}`)
  }

  const handleTabChange = (tab: NetworkTab) => {
    setActiveTab(tab)
    setSearchQuery('')
    setSelectedRole('All')
  }

  // =========================================
  // FOLLOWING AND FOLLOWERS CARDS
  // =========================================

  const renderFollowList = () => {
    if (filteredUsers.length === 0) {
      return (
        <div className="network-empty-state">
          <div className="network-empty-icon">
            <UserRound size={24} />
          </div>

          <h3>
            {searchQuery
              ? 'No people found'
              : activeTab === 'Following'
                ? 'Not following anyone yet'
                : 'No followers yet'}
          </h3>

          <p>
            {searchQuery
              ? 'Try another name, institution, or research area.'
              : activeTab === 'Following'
                ? 'Follow researchers and professionals to stay updated with their work.'
                : 'Your followers will appear here.'}
          </p>
        </div>
      )
    }

    return (
      <div className="network-people-list">
        {filteredUsers.map((user) => (
          <NetworkPersonCard
            key={user.id}
            user={user}
            activeTab={activeTab}
            isConnected={connectedUsers.includes(user.id)}
            isFollowing={followedUsers.includes(user.id)}
            onToggleFollow={toggleFollow}
            onViewProfile={viewProfile}
          />
        ))}
      </div>
    )
  }

  // =========================================
  // PAGE
  // =========================================

  return (
    <div className="my-network-page">
      <Header />

      <main className="my-network-main">
        <div className="my-network-layout">
          <aside className="my-network-left">
            <Sidebar />
          </aside>

          <section className="my-network-content">

            {/* Page Heading */}

            <div className="my-network-heading">
              <div>
                <span className="my-network-eyebrow">
                  YOUR PROFESSIONAL COMMUNITY
                </span>

                <h1>My Network</h1>

                <p>
                  Build meaningful professional relationships
                  across the pharmaceutical community.
                </p>
              </div>
            </div>

            {/* Network Statistics */}

            <div className="my-network-stats">
              <div className="my-network-stat-card">
                <div className="my-network-stat-icon connections">
                  <Users size={19} />
                </div>

                <div>
                  <strong>{connectedUsers.length}</strong>
                  <span>Connections</span>
                </div>
              </div>

              <div className="my-network-stat-card">
                <div className="my-network-stat-icon invitations">
                  <UserPlus size={19} />
                </div>

                <div>
                  <strong>{receivedRequests.length}</strong>
                  <span>Invitations</span>
                </div>
              </div>

              <div className="my-network-stat-card">
                <div className="my-network-stat-icon following">
                  <Send size={19} />
                </div>

                <div>
                  <strong>{followedUsers.length}</strong>
                  <span>Following</span>
                </div>
              </div>

              <div className="my-network-stat-card">
                <div className="my-network-stat-icon followers">
                  <UserCheck size={19} />
                </div>

                <div>
                  <strong>{followers.length}</strong>
                  <span>Followers</span>
                </div>
              </div>
            </div>

            {/* Network Tabs */}

            <div className="my-network-tabs-wrapper">
              <div className="my-network-tabs">
                {tabs.map(({ label, icon: Icon }) => (
                  <button
                    type="button"
                    key={label}
                    className={
                      activeTab === label ? 'active' : ''
                    }
                    onClick={() => handleTabChange(label)}
                  >
                    <Icon size={16} />
                    {label}

                    {label === 'Invitations' &&
                      receivedRequests.length > 0 && (
                        <span className="network-tab-count">
                          {receivedRequests.length}
                        </span>
                      )}
                  </button>
                ))}
              </div>
            </div>

            {/* Discover */}

            {activeTab === 'Discover' && (
              <>
                <div className="my-network-results-heading">
                  <div>
                    <h2>People you may know</h2>
                    <p>
                      Discover pharmacy professionals and
                      expand your network.
                    </p>
                  </div>
                </div>

                <DiscoverPeople
                  people={discoverableUsers}
                  connectedUsers={connectedUsers}
                  followedUsers={followedUsers}
                  sentRequests={sentRequests}
                  onConnect={sendConnectionRequest}
                  onCancelRequest={cancelConnectionRequest}
                  onToggleFollow={toggleFollow}
                  onViewProfile={viewProfile}
                />
              </>
            )}

            {/* My Connections */}

            {activeTab === 'My Connections' && (
              <MyConnections
                connections={connectionUsers}
                onRemoveConnection={removeConnection}
                onViewProfile={viewProfile}
              />
            )}

            {/* Invitations 

            {activeTab === 'Invitations' && (
              <ConnectionInvitations
                receivedRequests={receivedUsers}
                sentRequests={sentUsers}
                onAccept={acceptConnectionRequest}
                onIgnore={ignoreConnectionRequest}
                onCancel={cancelConnectionRequest}
                onViewProfile={viewProfile}
              />
            )}*/}

            {/* Following */}

            {activeTab === 'Following' && (
              <>
                <div className="my-network-results-heading">
                  <div>
                    <h2>People you follow</h2>
                    <p>
                      Stay updated with professionals and
                      researchers you follow.
                    </p>
                  </div>
                </div>

                <div className="my-network-toolbar">
                  <div className="my-network-search">
                    <Search size={17} />

                    <input
                      type="text"
                      placeholder="Search people you follow..."
                      value={searchQuery}
                      onChange={(event) =>
                        setSearchQuery(event.target.value)
                      }
                    />
                  </div>

                  <div className="my-network-role-filter">
                    <select
                      value={selectedRole}
                      onChange={(event) =>
                        setSelectedRole(event.target.value)
                      }
                    >
                      <option value="All">All Professionals</option>
                      <option value="Student">Students</option>
                      <option value="Faculty">Faculty</option>
                      <option value="Researcher">Researchers</option>
                      <option value="Professional">Professionals</option>
                    </select>
                  </div>
                </div>

                {renderFollowList()}
              </>
            )}

            {/* Followers */}

            {activeTab === 'Followers' && (
              <>
                <div className="my-network-results-heading">
                  <div>
                    <h2>Your Followers</h2>
                    <p>
                      Professionals who follow your profile.
                    </p>
                  </div>
                </div>

                <div className="my-network-toolbar">
                  <div className="my-network-search">
                    <Search size={17} />

                    <input
                      type="text"
                      placeholder="Search your followers..."
                      value={searchQuery}
                      onChange={(event) =>
                        setSearchQuery(event.target.value)
                      }
                    />
                  </div>

                  <div className="my-network-role-filter">
                    <select
                      value={selectedRole}
                      onChange={(event) =>
                        setSelectedRole(event.target.value)
                      }
                    >
                      <option value="All">All Professionals</option>
                      <option value="Student">Students</option>
                      <option value="Faculty">Faculty</option>
                      <option value="Researcher">Researchers</option>
                      <option value="Professional">Professionals</option>
                    </select>
                  </div>
                </div>

                {renderFollowList()}
              </>
            )}

            {/* Discover Banner */}

            <div className="my-network-discover-banner">
              <div>
                <span>
                  <FlaskConical size={16} />
                  PHARMALINK NETWORK
                </span>

                <h3>
                  Build connections that advance your career.
                </h3>

                <p>
                  Connect with researchers, academics, and
                  pharmaceutical professionals.
                </p>
              </div>

              <UserRound size={39} />
            </div>

          </section>
        </div>
      </main>
    </div>
  )
}

export default MyNetwork
