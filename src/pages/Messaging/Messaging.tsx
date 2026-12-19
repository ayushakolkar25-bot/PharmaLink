
import { useCallback, useState } from 'react'
//import { useNavigate } from 'react-router-dom'
import { ArrowLeft, MessageCircle } from 'lucide-react'

import Header from '../../components/navigation/Header'
import Sidebar from '../../components/navigation/Sidebar'

import ConversationList from './components/ConversationList'
import ChatWindow from './ChatWindow'

import './Messaging.css'

function Messaging() {
  //const navigate = useNavigate()

  const [activeConversationId, setActiveConversationId] =
    useState<string | null>(null)

  const [mobileChatOpen, setMobileChatOpen] = useState(false)

  const handleSelectConversation = useCallback((conversationId: string) => {
    setActiveConversationId(conversationId)
    setMobileChatOpen(true)
  }, [])

  const handleConversationCreated = useCallback((conversationId: string) => {
    setActiveConversationId(conversationId)
    setMobileChatOpen(true)
  }, [])

  const handleBackToConversations = () => {
    setMobileChatOpen(false)
  }

  return (
    <div className="messaging-page">
      <Header />

      <div className="messaging-layout">
        <aside className="messaging-sidebar">
          <Sidebar />
        </aside>

        <main className="messaging-main">
          <div className="messaging-heading">
            <div>
              <span className="messaging-eyebrow">
                PHARMALINK COMMUNICATION
              </span>

              <h1>Messaging</h1>

              <p>
                Connect, communicate and collaborate with pharmacy
                professionals.
              </p>
            </div>

            <div className="messaging-heading-icon">
              <MessageCircle size={23} />
            </div>
          </div>

          <div
            className={`messaging-container ${
              mobileChatOpen ? 'messaging-chat-active' : ''
            }`}
          >
            <section className="messaging-conversations-panel">
              <ConversationList
                activeConversationId={activeConversationId}
                onSelectConversation={handleSelectConversation}
                onConversationCreated={handleConversationCreated}
              />
            </section>

            <section className="messaging-chat-panel">
              <div className="messaging-mobile-back">
                <button
                  type="button"
                  onClick={handleBackToConversations}
                  aria-label="Back to conversations"
                >
                  <ArrowLeft size={18} />
                  <span>All conversations</span>
                </button>
              </div>

              <ChatWindow
                conversationId={activeConversationId}
              />
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Messaging
