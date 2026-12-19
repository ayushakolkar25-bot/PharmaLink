
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Building2,
  MapPin,
  GraduationCap,
  FlaskConical,
  Users,
  UserPlus,
  UserCheck,
  UserMinus,
  Clock,
  Check,
  BriefcaseBusiness,
} from 'lucide-react'

import Header from '../../components/navigation/Header'
import Sidebar from '../../components/navigation/Sidebar'

import type { NetworkUser } from './Components/NetworkPersonCard'

import './NetworkProfile.css'

type ProfileConnectionStatus =
  | 'none'
  | 'pending'
  | 'connected'

const demoUsers: NetworkUser[] = [
  {
    id: 1,
    name: 'Dr. Ananya Sharma',
    initials: 'AS',
    role: 'Faculty',
    designation: 'Associate Professor',
    institution: 'Institute of Pharmaceutical Sciences',
    location: 'Delhi, India',
    headline: 'Researching advanced drug delivery systems and pharmaceutical nanotechnology.',
    interests: ['Pharmaceutics', 'Nanotechnology', 'Drug Delivery Systems'],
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
    headline: 'Interested in pharmacology, clinical research, and translational medicine.',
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
    headline: 'Working on herbal drug development and formulation research.',
    interests: ['Pharmacognosy', 'Herbal Formulations'],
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
    headline: 'Exploring pharmaceutical chemistry and analytical research.',
    interests: ['Pharmaceutical Chemistry', 'Analytical Research'],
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
    headline: 'Focused on pharmacology, drug safety, and pharmacovigilance.',
    interests: ['Pharmacology', 'Drug Safety'],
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
    headline: 'Interested in pharmaceutical sciences and research opportunities.',
    interests: ['Pharmaceutical Sciences', 'Research'],
    mutualConnections: 4,
  },
]

interface NetworkProfileProps {
  currentUserId?: number
  connectedUsers?: number[]
  followedUsers?: number[]
  sentRequests?: number[]
  onConnect?: (userId: number) => void
  onCancelRequest?: (userId: number) => void
  onToggleFollow?: (userId: number) => void
}

export default function NetworkProfile({
  currentUserId,
  connectedUsers = [],
  followedUsers = [],
  sentRequests = [],
  onConnect,
  onCancelRequest,
  onToggleFollow,
}: NetworkProfileProps) {
  const navigate = useNavigate()
  const { userId } = useParams<{ userId: string }>()

  const [localConnectionStatus, setLocalConnectionStatus] =
    useState<ProfileConnectionStatus>('none')

  const [localFollowing, setLocalFollowing] = useState(false)

  const user = demoUsers.find(
    (person) => person.id === Number(userId),
  )

  if (!user || user.id === currentUserId) {
    return (
      <>
        <Header />

        <div className="network-profile-layout">
          <Sidebar />

          <main className="network-profile-main">
            <div className="network-profile-not-found">
              <Users size={36} />

              <h2>Profile not found</h2>

              <p>
                This profile may no longer be available.
              </p>

              <button
                type="button"
                onClick={() => navigate('/network')}
              >
                <ArrowLeft size={16} />
                Back to My Network
              </button>
            </div>
          </main>
        </div>
      </>
    )
  }

  const isConnected =
    connectedUsers.includes(user.id) ||
    localConnectionStatus === 'connected'

  const isPending =
    sentRequests.includes(user.id) ||
    localConnectionStatus === 'pending'

  const isFollowing =
    followedUsers.includes(user.id) || localFollowing

  const handleConnect = () => {
    if (onConnect) {
      onConnect(user.id)
    } else {
      setLocalConnectionStatus('pending')
    }
  }

  const handleCancelRequest = () => {
    if (onCancelRequest) {
      onCancelRequest(user.id)
    } else {
      setLocalConnectionStatus('none')
    }
  }

  const handleFollow = () => {
    if (onToggleFollow) {
      onToggleFollow(user.id)
    } else {
      setLocalFollowing((previous) => !previous)
    }
  }

  const renderConnectionButton = () => {
    if (isConnected) {
      return (
        <button
          type="button"
          className="network-profile-button connected"
          disabled
        >
          <UserCheck size={17} />
          Connected
        </button>
      )
    }

    if (isPending) {
      return (
        <button
          type="button"
          className="network-profile-button pending"
          onClick={handleCancelRequest}
        >
          <Clock size={17} />
          Cancel Request
        </button>
      )
    }

    return (
      <button
        type="button"
        className="network-profile-button primary"
        onClick={handleConnect}
      >
        <UserPlus size={17} />
        Connect
      </button>
    )
  }

  const getRoleIcon = () => {
    switch (user.role) {
      case 'Student':
        return <GraduationCap size={15} />

      case 'Faculty':
        return <Building2 size={15} />

      case 'Researcher':
        return <FlaskConical size={15} />

      case 'Professional':
        return <BriefcaseBusiness size={15} />
    }
  }

  return (
    <>
      <Header />

      <div className="network-profile-layout">
        <Sidebar />

        <main className="network-profile-main">
          <button
            type="button"
            className="network-profile-back"
            onClick={() => navigate('/network')}
          >
            <ArrowLeft size={17} />
            Back to My Network
          </button>

          {/* Profile Header */}

          <section className="network-profile-card">
            <div className="network-profile-cover" />

            <div className="network-profile-header-content">
              <div className="network-profile-avatar">
                {user.initials}
              </div>

              <div className="network-profile-heading">
                <div className="network-profile-name-row">
                  <h1>{user.name}</h1>

                  {user.verified && (
                    <span
                      className="network-profile-verified"
                      title="Verified profile"
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                  )}
                </div>

                <p className="network-profile-designation">
                  {user.designation}
                </p>

                <p className="network-profile-headline">
                  {user.headline}
                </p>

                <div className="network-profile-meta">
                  <span>
                    {getRoleIcon()}
                    {user.role}
                  </span>

                  <span>
                    <Building2 size={15} />
                    {user.institution}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {user.location}
                  </span>
                </div>

                <div className="network-profile-mutual">
                  <Users size={15} />
                  {user.mutualConnections} mutual connections
                </div>
              </div>

              <div className="network-profile-actions">
                {renderConnectionButton()}

                <button
                  type="button"
                  className={
                    isFollowing
                      ? 'network-profile-button secondary'
                      : 'network-profile-button follow'
                  }
                  onClick={handleFollow}
                >
                  {isFollowing ? (
                    <>
                      <UserMinus size={17} />
                      Following
                    </>
                  ) : (
                    <>
                      <UserPlus size={17} />
                      Follow
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* About */}

          <section className="network-profile-section">
            <h2>About</h2>

            <p>{user.headline}</p>
          </section>

          {/* Professional Information */}

          <section className="network-profile-section">
            <h2>Professional Information</h2>

            <div className="network-profile-information">
              <div className="network-profile-information-item">
                <div className="network-profile-information-icon">
                  {getRoleIcon()}
                </div>

                <div>
                  <span>Professional Role</span>
                  <strong>{user.role}</strong>
                </div>
              </div>

              <div className="network-profile-information-item">
                <div className="network-profile-information-icon">
                  <Building2 size={17} />
                </div>

                <div>
                  <span>Institution</span>
                  <strong>{user.institution}</strong>
                </div>
              </div>

              <div className="network-profile-information-item">
                <div className="network-profile-information-icon">
                  <MapPin size={17} />
                </div>

                <div>
                  <span>Location</span>
                  <strong>{user.location}</strong>
                </div>
              </div>
            </div>
          </section>

          {/* Research Interests */}

          <section className="network-profile-section">
            <h2>Research Interests</h2>

            {user.interests.length > 0 ? (
              <div className="network-profile-interests">
                {user.interests.map((interest: string) => (
                  <span key={interest}>
                    {interest}
                  </span>
                ))}
              </div>
            ) : (
              <p>No research interests have been added.</p>
            )}
          </section>
        </main>
      </div>
    </>
  )
}
