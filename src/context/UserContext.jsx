import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isOnboarded, setIsOnboarded] = useState(false)
  const [learningProgress, setLearningProgress] = useState({})
  const [personalizedPath, setPersonalizedPath] = useState([])

  useEffect(() => {
    // Load user data from localStorage
    const savedUser = localStorage.getItem('cryptosensei_user')
    const savedProgress = localStorage.getItem('cryptosensei_progress')
    const savedPath = localStorage.getItem('cryptosensei_path')
    
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsOnboarded(true)
    }
    if (savedProgress) {
      setLearningProgress(JSON.parse(savedProgress))
    }
    if (savedPath) {
      setPersonalizedPath(JSON.parse(savedPath))
    }
  }, [])

  const completeOnboarding = (userProfile) => {
    const newUser = {
      id: Date.now().toString(),
      ...userProfile,
      premiumStatus: false,
      createdAt: new Date().toISOString()
    }
    
    setUser(newUser)
    setIsOnboarded(true)
    localStorage.setItem('cryptosensei_user', JSON.stringify(newUser))
    
    // Generate personalized path based on profile
    const path = generatePersonalizedPath(userProfile)
    setPersonalizedPath(path)
    localStorage.setItem('cryptosensei_path', JSON.stringify(path))
  }

  const updateProgress = (moduleId) => {
    const newProgress = {
      ...learningProgress,
      [moduleId]: {
        completed: true,
        completedAt: new Date().toISOString()
      }
    }
    setLearningProgress(newProgress)
    localStorage.setItem('cryptosensei_progress', JSON.stringify(newProgress))
  }

  const generatePersonalizedPath = (profile) => {
    const { riskTolerance, investmentGoals, experience } = profile
    let modules = []

    // Always start with basics
    modules.push('blockchain-basics', 'cryptocurrency-basics', 'wallet-fundamentals')

    if (investmentGoals.includes('investing')) {
      modules.push('investment-strategies', 'risk-management')
    }
    if (investmentGoals.includes('defi')) {
      modules.push('defi-basics', 'yield-farming', 'liquidity-pools')
    }
    if (investmentGoals.includes('nfts')) {
      modules.push('nft-basics', 'nft-marketplace')
    }
    if (investmentGoals.includes('trading')) {
      modules.push('trading-basics', 'technical-analysis')
    }

    // Add advanced topics for higher risk tolerance
    if (riskTolerance === 'high') {
      modules.push('advanced-defi', 'dao-governance')
    }

    return modules
  }

  return (
    <UserContext.Provider value={{
      user,
      isOnboarded,
      learningProgress,
      personalizedPath,
      completeOnboarding,
      updateProgress,
    }}>
      {children}
    </UserContext.Provider>
  )
}