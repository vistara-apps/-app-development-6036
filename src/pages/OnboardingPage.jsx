import React from 'react'
import { useNavigate } from 'react-router-dom'
import UserOnboardingWizard from '../components/UserOnboardingWizard'
import { useUser } from '../context/UserContext'

const OnboardingPage = () => {
  const navigate = useNavigate()
  const { completeOnboarding } = useUser()

  const handleOnboardingComplete = (userData) => {
    completeOnboarding(userData)
    navigate('/learn')
  }

  return (
    <div className="min-h-screen py-20">
      <UserOnboardingWizard onComplete={handleOnboardingComplete} />
    </div>
  )
}

export default OnboardingPage