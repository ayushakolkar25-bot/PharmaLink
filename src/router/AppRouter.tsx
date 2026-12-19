
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from 'react-router-dom'

// Main pages
import Landing from '../pages/Landing/Landing'
import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'
import Feed from '../pages/Feed/Feed'
import Profile from '../pages/Profile/Profile'

// Legal and information pages
import PrivacyPolicy from '../pages/PivacyPolicy/PrivacyPolicy'
import CopyrightPolicy from '../pages/CopyrightPolicy/CopyrightPolicy'
import Accessibility from '../pages/Accessibility/Accessibility'
import CommunityGuidelines from '../pages/CommunityGuidelines/CommunityGuidelines'
import UserAgreement from '../pages/UserAgreement/UserAgreement'
import CookiesPolicy from '../pages/CookiesPolicy/CookiesPolicy'
import HelpCenter from '../pages/HelpCenter/HelpCenter'
import Contact from '../pages/Contact/Contact'
import About from '../pages/about/about'

// Research pages
import Research from '../pages/Research/Research'
import Projects from '../pages/Research/projects/Projects'
import CreateProject from '../pages/Research/projects/CreateProject'
import ProjectDetails from '../pages/Research/projects/ProjectDetails'
import Publications from '../pages/Research/publications/Publications'
import PublicationDetails from '../pages/Research/publications/PublicationDetails'
import Researchers from '../pages/Research/researchers/Researchers'
import ResearcherProfile from '../pages/Research/researchers/ResearcherProfile'
import Collaborations from '../pages/Research/collaborations/Collaborations'
import MyResearch from '../pages/Research/my-research/MyResearch'


// Network pages
import MyNetwork from '../pages/Network/MyNetwork'
import NetworkProfile from '../pages/Network/NetworkProfile'

// Jobs pages
import Jobs from '../pages/Jobs/Services/Jobs'
import JobDetails from '../pages/Jobs/Services/JobDetails'

// Authentication
import { useAuthStore } from '../stores/authStore'


import Messaging from '../pages/Messaging/Messaging'

import Notifications from '../pages/Notifications/Notifications'

import News from '../pages/News/News'
import NewsArticle from '../pages/News/article/NewsArticle'


import Learning from '../pages/Learning/Learning'

// Protect pages that require authentication
function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuthStore()

  if (isLoading) {
    return <div>Loading PharmaLink...</div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Legal and information pages */}
        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        <Route
          path="/copyright-policy"
          element={<CopyrightPolicy />}
        />

        <Route
          path="/accessibility"
          element={<Accessibility />}
        />

        <Route
          path="/community-guidelines"
          element={<CommunityGuidelines />}
        />

        <Route
          path="/user-agreement"
          element={<UserAgreement />}
        />

        <Route
          path="/cookies-policy"
          element={<CookiesPolicy />}
        />

        <Route
          path="/help-center"
          element={<HelpCenter />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        {/* Protected application pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/feed" element={<Feed />} />
          <Route path="/profile" element={<Profile />} />

          {/* Research */}
          <Route path="/research" element={<Research />} />

          <Route
            path="/research/my-research"
            element={<MyResearch />}
          />

          {/* Research Projects */}
          <Route
            path="/research/projects"
            element={<Projects />}
          />

          <Route
            path="/research/create-project"
            element={<CreateProject />}
          />

          <Route
            path="/research/projects/:projectId"
            element={<ProjectDetails />}
          />

          {/* Publications */}
          <Route
            path="/research/publications"
            element={<Publications />}
          />

          <Route
            path="/research/publications/:publicationId"
            element={<PublicationDetails />}
          />

          {/* Researchers */}
          <Route
            path="/research/researchers"
            element={<Researchers />}
          />

          <Route
            path="/research/researchers/:researcherId"
            element={<ResearcherProfile />}
          />

          {/* Collaborations */}
          <Route
            path="/research/collaborations"
            element={<Collaborations />}
          />

          {/* Jobs */}
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:jobId" element={<JobDetails />} />


          <Route path="/messages" element={<Messaging />} />

          <Route path="/news" element={<News />} />
          <Route path="/news/:articleId" element={<NewsArticle />} />

          <Route path="/learning" element={<Learning />} />

        </Route>

        {/* Unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
        {/* My Network */}
        <Route path="/network" element={<MyNetwork />} />

        <Route path="/notifications" element={<Notifications />} />

        <Route
          path="/network/:userId"
          element={<NetworkProfile />}
        />

       
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
