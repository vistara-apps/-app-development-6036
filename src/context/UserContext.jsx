import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [learningProgress, setLearningProgress] = useState({})
  const [personalizedPath, setPersonalizedPath] = useState([])
  const [scamAnalysisHistory, setScamAnalysisHistory] = useState([])

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('cryptosensei_user')
    const savedProgress = localStorage.getItem('cryptosensei_progress')
    const savedPath = localStorage.getItem('cryptosensei_path')
    const savedHistory = localStorage.getItem('cryptosensei_scam_history')

    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    if (savedProgress) {
      setLearningProgress(JSON.parse(savedProgress))
    }
    if (savedPath) {
      setPersonalizedPath(JSON.parse(savedPath))
    }
    if (savedHistory) {
      setScamAnalysisHistory(JSON.parse(savedHistory))
    }
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('cryptosensei_user', JSON.stringify(user))
    }
  }, [user])

  useEffect(() => {
    localStorage.setItem('cryptosensei_progress', JSON.stringify(learningProgress))
  }, [learningProgress])

  useEffect(() => {
    localStorage.setItem('cryptosensei_path', JSON.stringify(personalizedPath))
  }, [personalizedPath])

  useEffect(() => {
    localStorage.setItem('cryptosensei_scam_history', JSON.stringify(scamAnalysisHistory))
  }, [scamAnalysisHistory])

  const completeOnboarding = (userData) => {
    const newUser = {
      ...userData,
      userId: Date.now().toString(),
      premiumStatus: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setUser(newUser)
    
    // Generate personalized learning path based on user preferences
    const path = generatePersonalizedPath(userData.riskTolerance, userData.investmentGoals)
    setPersonalizedPath(path)
  }

  const generatePersonalizedPath = (riskTolerance, goals) => {
    const allModules = [
      { id: 'crypto-basics', title: 'What is Cryptocurrency?', difficulty: 'beginner' },
      { id: 'blockchain-explained', title: 'Blockchain Technology Simplified', difficulty: 'beginner' },
      { id: 'wallet-types', title: 'Types of Crypto Wallets', difficulty: 'beginner' },
      { id: 'buying-crypto', title: 'How to Buy Your First Crypto', difficulty: 'beginner' },
      { id: 'bitcoin-ethereum', title: 'Bitcoin vs Ethereum', difficulty: 'intermediate' },
      { id: 'defi-basics', title: 'Decentralized Finance (DeFi) Basics', difficulty: 'intermediate' },
      { id: 'nft-guide', title: 'Understanding NFTs', difficulty: 'intermediate' },
      { id: 'stablecoins', title: 'What are Stablecoins?', difficulty: 'beginner' },
      { id: 'security-best-practices', title: 'Crypto Security Best Practices', difficulty: 'beginner' },
      { id: 'advanced-trading', title: 'Advanced Trading Strategies', difficulty: 'advanced' }
    ]

    let path = ['crypto-basics', 'blockchain-explained', 'wallet-types', 'security-best-practices']

    if (goals.includes('investing')) {
      path.push('buying-crypto', 'bitcoin-ethereum', 'stablecoins')
    }
    if (goals.includes('defi')) {
      path.push('defi-basics')
    }
    if (goals.includes('nfts')) {
      path.push('nft-guide')
    }
    if (riskTolerance === 'high' && goals.includes('trading')) {
      path.push('advanced-trading')
    }

    return path.map(id => allModules.find(module => module.id === id)).filter(Boolean)
  }

  const markModuleComplete = (moduleId) => {
    setLearningProgress(prev => ({
      ...prev,
      [moduleId]: {
        completed: true,
        completedAt: new Date().toISOString()
      }
    }))
  }

  const addScamAnalysis = (analysis) => {
    const newAnalysis = {
      ...analysis,
      logId: Date.now().toString(),
      userId: user?.userId,
      timestamp: new Date().toISOString()
    }
    setScamAnalysisHistory(prev => [newAnalysis, ...prev.slice(0, 9)]) // Keep last 10
  }

  const value = {
    user,
    setUser,
    learningProgress,
    personalizedPath,
    scamAnalysisHistory,
    completeOnboarding,
    markModuleComplete,
    addScamAnalysis
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}