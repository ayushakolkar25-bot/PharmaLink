
import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import {
  type User,
  type Experience,
  type Education,
  type Research,
} from '../data/users'

import { supabase } from '../lib/supabase'

interface AuthContextValue {
  currentUser: User | null
  isAuthenticated: boolean
  isLoading: boolean

  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>

  updateProfile: (updates: Partial<User>) => Promise<void>

  addExperience: (experience: Experience) => void
  updateExperience: (id: string, updates: Partial<Experience>) => void
  deleteExperience: (id: string) => void

  addEducation: (education: Education) => void
  updateEducation: (id: string, updates: Partial<Education>) => void
  deleteEducation: (id: string) => void

  addResearch: (research: Research) => void
  updateResearch: (id: string, updates: Partial<Research>) => void
  deleteResearch: (id: string) => void

  addSkill: (skill: string) => void
  removeSkill: (skill: string) => void

  connectToUser: (userId: string) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

interface AuthProviderProps {
  children: ReactNode
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Fetch the logged-in user's profile from Supabase.
  useEffect(() => {
    let mounted = true

    async function loadUserProfile(userId: string) {
      const { data, error } = await supabase
        .from('profiles')
        .select(
          'id, name, role, headline, organization, location, bio, avatar_url, verified',
        )
        .eq('id', userId)
        .single()

      if (!mounted) return

      if (error || !data) {
        console.error('Unable to load user profile:', error)
        setCurrentUser(null)
        setIsLoading(false)
        return
      }

      const name = data.name || 'PharmaLink User'

      const profile: User = {
        id: data.id,
        name,
        initials: getInitials(name),
        role: (data.role || 'student') as User['role'],
        headline: data.headline || '',
        organization: data.organization || '',
        location: data.location || '',
        bio: data.bio || '',
        avatar: data.avatar_url || undefined,
        skills: [],
        interests: [],
        experience: [],
        education: [],
        research: [],
        connections: 0,
        followers: 0,
        verified: data.verified ?? false,
      }

      setCurrentUser(profile)
      setIsLoading(false)
    }

    async function initializeAuth() {
      const { data, error } = await supabase.auth.getSession()

      if (!mounted) return

      if (error) {
        console.error('Unable to check authentication session:', error)
        setCurrentUser(null)
        setIsLoading(false)
        return
      }

      if (data.session?.user) {
        await loadUserProfile(data.session.user.id)
      } else {
        setCurrentUser(null)
        setIsLoading(false)
      }
    }

    // Listen for login, logout and session changes.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setIsLoading(true)
        void loadUserProfile(session.user.id)
      } else {
        setCurrentUser(null)
        setIsLoading(false)
      }
    })

    void initializeAuth()

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  // Sign in with email and password.
  async function login(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      throw error
    }
  }

  // Sign out of Supabase.
  async function logout() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      throw error
    }
  }

  // Save profile changes to the Supabase profiles table.
  async function updateProfile(updates: Partial<User>) {
    if (!currentUser) {
      throw new Error('You must be logged in to update your profile.')
    }

    const databaseUpdates: {
      name?: string
      headline?: string
      organization?: string
      location?: string
      bio?: string
      avatar_url?: string | null
      role?: User['role']
    } = {}

    if (updates.name !== undefined) databaseUpdates.name = updates.name
    if (updates.headline !== undefined) databaseUpdates.headline = updates.headline
    if (updates.organization !== undefined) databaseUpdates.organization = updates.organization
    if (updates.location !== undefined) databaseUpdates.location = updates.location
    if (updates.bio !== undefined) databaseUpdates.bio = updates.bio
    if (updates.avatar !== undefined) databaseUpdates.avatar_url = updates.avatar ?? null
    if (updates.role !== undefined) databaseUpdates.role = updates.role

    if (Object.keys(databaseUpdates).length === 0) return

    const { data, error } = await supabase
      .from('profiles')
      .update(databaseUpdates)
      .eq('id', currentUser.id)
      .select()
      .single()

    if (error) {
      throw error
    }

    if (data) {
      setCurrentUser((previousUser) => {
        if (!previousUser) return null

        const updatedName = data.name || previousUser.name

        return {
          ...previousUser,
          name: updatedName,
          initials: getInitials(updatedName),
          headline: data.headline || '',
          organization: data.organization || '',
          location: data.location || '',
          bio: data.bio || '',
          avatar: data.avatar_url || undefined,
          role: (data.role || 'student') as User['role'],
        }
      })
    }
  }

  // Experience functions — local state for now.
  function addExperience(experience: Experience) {
    setCurrentUser((user) =>
      user ? { ...user, experience: [...user.experience, experience] } : null,
    )
  }

  function updateExperience(id: string, updates: Partial<Experience>) {
    setCurrentUser((user) =>
      user
        ? {
            ...user,
            experience: user.experience.map((item) =>
              item.id === id ? { ...item, ...updates } : item,
            ),
          }
        : null,
    )
  }

  function deleteExperience(id: string) {
    setCurrentUser((user) =>
      user
        ? { ...user, experience: user.experience.filter((item) => item.id !== id) }
        : null,
    )
  }

  // Education functions — local state for now.
  function addEducation(education: Education) {
    setCurrentUser((user) =>
      user ? { ...user, education: [...user.education, education] } : null,
    )
  }

  function updateEducation(id: string, updates: Partial<Education>) {
    setCurrentUser((user) =>
      user
        ? {
            ...user,
            education: user.education.map((item) =>
              item.id === id ? { ...item, ...updates } : item,
            ),
          }
        : null,
    )
  }

  function deleteEducation(id: string) {
    setCurrentUser((user) =>
      user
        ? { ...user, education: user.education.filter((item) => item.id !== id) }
        : null,
    )
  }

  // Research functions — local state for now.
  function addResearch(research: Research) {
    setCurrentUser((user) =>
      user ? { ...user, research: [...user.research, research] } : null,
    )
  }

  function updateResearch(id: string, updates: Partial<Research>) {
    setCurrentUser((user) =>
      user
        ? {
            ...user,
            research: user.research.map((item) =>
              item.id === id ? { ...item, ...updates } : item,
            ),
          }
        : null,
    )
  }

  function deleteResearch(id: string) {
    setCurrentUser((user) =>
      user
        ? { ...user, research: user.research.filter((item) => item.id !== id) }
        : null,
    )
  }

  // Skills functions — local state for now.
  function addSkill(skill: string) {
    const cleanSkill = skill.trim()
    if (!cleanSkill) return

    setCurrentUser((user) => {
      if (!user) return null

      const alreadyExists = user.skills.some(
        (item) => item.toLowerCase() === cleanSkill.toLowerCase(),
      )

      if (alreadyExists) return user

      return { ...user, skills: [...user.skills, cleanSkill] }
    })
  }

  function removeSkill(skill: string) {
    setCurrentUser((user) =>
      user
        ? { ...user, skills: user.skills.filter((item) => item !== skill) }
        : null,
    )
  }

  // Connection function — temporary local implementation.
  function connectToUser(userId: string) {
    console.log(`Connection request sent to ${userId}`)

    setCurrentUser((user) =>
      user ? { ...user, connections: user.connections + 1 } : null,
    )
  }

  const value: AuthContextValue = {
    currentUser,
    isAuthenticated: currentUser !== null,
    isLoading,

    login,
    logout,
    updateProfile,

    addExperience,
    updateExperience,
    deleteExperience,

    addEducation,
    updateEducation,
    deleteEducation,

    addResearch,
    updateResearch,
    deleteResearch,

    addSkill,
    removeSkill,

    connectToUser,
  }

  return createElement(AuthContext.Provider, { value }, children)
}

export function useAuthStore() {
  const context = useContext(AuthContext)

  if (context === null) {
    throw new Error('useAuthStore must be used inside AuthProvider.')
  }

  return context
}
