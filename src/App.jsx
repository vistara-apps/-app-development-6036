import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import LearnPage from './pages/LearnPage'
import ScamDetectorPage from './pages/ScamDetectorPage'
import WalletGuidePage from './pages/WalletGuidePage'
import ProfilePage from './pages/ProfilePage'
import { UserProvider } from './context/UserContext'

function App() {
  return (
    <UserProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/scam-detector" element={<ScamDetectorPage />} />
          <Route path="/wallet-guide" element={<WalletGuidePage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </AppShell>
    </UserProvider>
  )
}

export default App