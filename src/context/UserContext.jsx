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
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('cryptosensei-user')
    return saved ? JSON.parse(saved) : null
  })

  const [learningProgress, setLearningProgress] = useState(() => {
    const saved = localStorage.getItem('cryptosensei-progress')
    return saved ? JSON.parse(saved) : {}
  })

  const [completedModules, setCompletedModules] = useState(() => {
    const saved = localStorage.getItem('cryptosensei-completed')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('cryptosensei-user', JSON.stringify(user))
    }
  }, [user])

  useEffect(() => {
    localStorage.setItem('cryptosensei-progress', JSON.stringify(learningProgress))
  }, [learningProgress])

  useEffect(() => {
    localStorage.setItem('cryptosensei-completed', JSON.stringify(completedModules))
  }, [completedModules])

  const updateUser = (userData) => {
    setUser(userData)
  }

  const markModuleComplete = (moduleId) => {
    if (!completedModules.includes(moduleId)) {
      setCompletedModules([...completedModules, moduleId])
    }
  }

  const updateProgress = (category, progress) => {
    setLearningProgress(prev => ({
      ...prev,
      [category]: progress
    }))
  }

  return (
    <UserContext.Provider value={{
      user,
      updateUser,
      learningProgress,
      updateProgress,
      completedModules,
      markModuleComplete
    }}>
      {children}
    </UserContext.Provider>
  )
}