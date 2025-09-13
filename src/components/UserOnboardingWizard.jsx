import React, { useState } from 'react'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import CTAButton from './CTAButton'

export default function UserOnboardingWizard({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    experience: '',
    riskTolerance: '',
    investmentGoals: [],
    timeCommitment: '',
    mainInterest: ''
  })

  const steps = [
    {
      title: 'Welcome to CryptoSensei!',
      subtitle: 'Let\'s personalize your learning journey',
      component: WelcomeStep
    },
    {
      title: 'Your Experience Level',
      subtitle: 'This helps us recommend the right content',
      component: ExperienceStep
    },
    {
      title: 'Risk Assessment',
      subtitle: 'Understanding your comfort with risk',
      component: RiskStep
    },
    {
      title: 'Your Goals',
      subtitle: 'What do you want to achieve?',
      component: GoalsStep
    },
    {
      title: 'Time Commitment',
      subtitle: 'How much time can you dedicate to learning?',
      component: TimeStep
    }
  ]

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete(formData)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0: return true
      case 1: return formData.experience !== ''
      case 2: return formData.riskTolerance !== ''
      case 3: return formData.investmentGoals.length > 0
      case 4: return formData.timeCommitment !== ''
      default: return false
    }
  }

  const CurrentStepComponent = steps[currentStep].component

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-surface rounded-xl shadow-modal p-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-text-secondary">Step {currentStep + 1} of {steps.length}</span>
            <span className="text-sm text-text-secondary">{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            {steps[currentStep].title}
          </h2>
          <p className="text-text-secondary mb-6">
            {steps[currentStep].subtitle}
          </p>

          <CurrentStepComponent
            formData={formData}
            updateFormData={updateFormData}
          />
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <CTAButton
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
            className={currentStep === 0 ? 'invisible' : ''}
          >
            <ChevronLeft size={16} className="mr-1" />
            Back
          </CTAButton>

          <CTAButton
            variant="primary"
            onClick={nextStep}
            disabled={!isStepValid()}
          >
            {currentStep === steps.length - 1 ? 'Complete Setup' : 'Continue'}
            <ChevronRight size={16} className="ml-1" />
          </CTAButton>
        </div>
      </div>
    </div>
  )
}

// Step Components
function WelcomeStep() {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-white font-bold text-xl">CS</span>
      </div>
      <p className="text-text-secondary">
        We'll ask you a few questions to create a personalized learning path that matches your goals and experience level.
      </p>
    </div>
  )
}

function ExperienceStep({ formData, updateFormData }) {
  const options = [
    { value: 'complete-beginner', label: 'Complete Beginner', desc: 'I\'ve heard of crypto but don\'t understand it' },
    { value: 'some-knowledge', label: 'Some Knowledge', desc: 'I know the basics but want to learn more' },
    { value: 'intermediate', label: 'Intermediate', desc: 'I\'ve made some investments and understand key concepts' },
    { value: 'advanced', label: 'Advanced', desc: 'I\'m experienced but want to stay updated' }
  ]

  return (
    <div className="space-y-3">
      {options.map((option) => (
        <label
          key={option.value}
          className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
            formData.experience === option.value
              ? 'border-primary bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <input
            type="radio"
            name="experience"
            value={option.value}
            checked={formData.experience === option.value}
            onChange={(e) => updateFormData('experience', e.target.value)}
            className="sr-only"
          />
          <div className="font-medium text-text-primary">{option.label}</div>
          <div className="text-sm text-text-secondary">{option.desc}</div>
        </label>
      ))}
    </div>
  )
}

function RiskStep({ formData, updateFormData }) {
  const options = [
    { value: 'conservative', label: 'Conservative', desc: 'I prefer low-risk, stable investments' },
    { value: 'moderate', label: 'Moderate', desc: 'I\'m comfortable with some risk for better returns' },
    { value: 'aggressive', label: 'Aggressive', desc: 'I\'m willing to take high risks for high rewards' }
  ]

  return (
    <div className="space-y-3">
      {options.map((option) => (
        <label
          key={option.value}
          className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
            formData.riskTolerance === option.value
              ? 'border-primary bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <input
            type="radio"
            name="riskTolerance"
            value={option.value}
            checked={formData.riskTolerance === option.value}
            onChange={(e) => updateFormData('riskTolerance', e.target.value)}
            className="sr-only"
          />
          <div className="font-medium text-text-primary">{option.label}</div>
          <div className="text-sm text-text-secondary">{option.desc}</div>
        </label>
      ))}
    </div>
  )
}

function GoalsStep({ formData, updateFormData }) {
  const options = [
    { value: 'investing', label: 'Long-term Investing', desc: 'Building wealth over time' },
    { value: 'trading', label: 'Active Trading', desc: 'Short-term buying and selling' },
    { value: 'defi', label: 'DeFi Exploration', desc: 'Decentralized finance protocols' },
    { value: 'nfts', label: 'NFTs & Digital Art', desc: 'Non-fungible tokens and collectibles' },
    { value: 'technology', label: 'Understanding Technology', desc: 'How blockchain actually works' },
    { value: 'career', label: 'Career Development', desc: 'Working in the crypto industry' }
  ]

  const toggleGoal = (goal) => {
    const current = formData.investmentGoals
    if (current.includes(goal)) {
      updateFormData('investmentGoals', current.filter(g => g !== goal))
    } else {
      updateFormData('investmentGoals', [...current, goal])
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-text-secondary mb-4">Select all that interest you:</p>
      {options.map((option) => (
        <label
          key={option.value}
          className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
            formData.investmentGoals.includes(option.value)
              ? 'border-primary bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <input
            type="checkbox"
            checked={formData.investmentGoals.includes(option.value)}
            onChange={() => toggleGoal(option.value)}
            className="sr-only"
          />
          <div className="font-medium text-text-primary">{option.label}</div>
          <div className="text-sm text-text-secondary">{option.desc}</div>
        </label>
      ))}
    </div>
  )
}

function TimeStep({ formData, updateFormData }) {
  const options = [
    { value: '5-10-mins', label: '5-10 minutes', desc: 'Quick daily reading' },
    { value: '15-30-mins', label: '15-30 minutes', desc: 'A few articles per session' },
    { value: '30-60-mins', label: '30-60 minutes', desc: 'Deep learning sessions' },
    { value: 'weekend', label: 'Weekends only', desc: 'Longer sessions when I have time' }
  ]

  return (
    <div className="space-y-3">
      {options.map((option) => (
        <label
          key={option.value}
          className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
            formData.timeCommitment === option.value
              ? 'border-primary bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <input
            type="radio"
            name="timeCommitment"
            value={option.value}
            checked={formData.timeCommitment === option.value}
            onChange={(e) => updateFormData('timeCommitment', e.target.value)}
            className="sr-only"
          />
          <div className="font-medium text-text-primary">{option.label}</div>
          <div className="text-sm text-text-secondary">{option.desc}</div>
        </label>
      ))}
    </div>
  )
}