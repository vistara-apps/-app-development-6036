import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import LearningModule from './components/LearningModule'
import ScamDetector from './components/ScamDetector'
import PersonalizedPath from './components/PersonalizedPath'
import WalletGuides from './components/WalletGuides'
import UserProfile from './components/UserProfile'
import { UserProvider } from './context/UserContext'

function App() {
  const [currentView, setCurrentView] = useState('home')

  const renderView = () => {
    switch (currentView) {
      case 'learn':
        return <LearningModule />
      case 'scam-detector':
        return <ScamDetector />
      case 'paths':
        return <PersonalizedPath />
      case 'wallets':
        return <WalletGuides />
      case 'profile':
        return <UserProfile />
      default:
        return (
          <>
            <Hero onGetStarted={() => setCurrentView('paths')} />
            <Features onFeatureClick={setCurrentView} />
          </>
        )
    }
  }

  return (
    <UserProvider>
      <div className="min-h-screen bg-crypto-dark">
        <Header currentView={currentView} onNavigate={setCurrentView} />
        <main className="pt-16">
          {renderView()}
        </main>
      </div>
    </UserProvider>
  )
}

export default App