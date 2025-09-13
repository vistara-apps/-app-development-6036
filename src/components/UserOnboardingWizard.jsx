import React, { useState } from 'react'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import CTAButton from './CTAButton'

const UserOnboardingWizard = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    riskTolerance: '',
    investmentGoals: [],
    experience: '',
    interests: []
  })

  const steps = [
    {
      title: 'Welcome to CryptoSensei!',
      subtitle: 'Let\'s personalize your learning journey',
      type: 'welcome'
    },
    {
      title: 'What\'s your risk tolerance?',
      subtitle: 'This helps us recommend appropriate learning content',
      type: 'risk'
    },
    {
      title: 'What are your crypto goals?',
      subtitle: 'Select all that apply',
      type: 'goals'
    },
    {
      title: 'How would you describe your experience?',
      subtitle: 'Be honest - we\'re here to help you learn!',
      type: 'experience'
    }
  ]

  const riskOptions = [
    { value: 'low', label: 'Conservative', description: 'I prefer safe, stable investments' },
    { value: 'medium', label: 'Moderate', description: 'I\'m willing to take some calculated risks' },
    { value: 'high', label: 'Aggressive', description: 'I\'m comfortable with high-risk, high-reward investments' }
  ]

  const goalOptions = [
    { value: 'investing', label: 'Long-term Investing', description: 'Buy and hold cryptocurrencies' },
    { value: 'trading', label: 'Active Trading', description: 'Buy and sell frequently for profit' },
    { value: 'defi', label: 'DeFi Exploration', description: 'Use decentralized finance protocols' },
    { value: 'nfts', label: 'NFT Collecting', description: 'Understand and collect NFTs' },
    { value: 'technology', label: 'Technology Learning', description: 'Understand blockchain technology' }
  ]

  const experienceOptions = [
    { value: 'complete-beginner', label: 'Complete Beginner', description: 'I\'ve never owned cryptocurrency' },
    { value: 'some-knowledge', label: 'Some Knowledge', description: 'I know a little but want to learn more' },
    { value: 'intermediate', label: 'Intermediate', description: 'I own crypto but want to deepen my knowledge' }
  ]

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const toggleArrayValue = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }))
  }

  const canProceed = () => {
    switch (currentStep) {
      case 0: return true
      case 1: return formData.riskTolerance !== ''
      case 2: return formData.investmentGoals.length > 0
      case 3: return formData.experience !== ''
      default: return false
    }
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

  const renderStepContent = () => {
    const step = steps[currentStep]

    switch (step.type) {
      case 'welcome':
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto">
              <span className="text-white font-bold text-2xl">CS</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Welcome to CryptoSensei!</h2>
              <p className="text-white/70">
                We'll create a personalized learning path just for you. This will only take a minute.
              </p>
            </div>
          </div>
        )

      case 'risk':
        return (
          <div className="space-y-4">
            {riskOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => updateFormData('riskTolerance', option.value)}
                className={`w-full p-4 rounded-lg border-2 text-left transition-custom ${
                  formData.riskTolerance === option.value
                    ? 'border-accent bg-accent/10'
                    : 'border-white/20 bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="font-medium text-white">{option.label}</div>
                <div className="text-sm text-white/70">{option.description}</div>
              </button>
            ))}
          </div>
        )

      case 'goals':
        return (
          <div className="space-y-3">
            {goalOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => toggleArrayValue('investmentGoals', option.value)}
                className={`w-full p-4 rounded-lg border-2 text-left transition-custom ${
                  formData.investmentGoals.includes(option.value)
                    ? 'border-accent bg-accent/10'
                    : 'border-white/20 bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="font-medium text-white">{option.label}</div>
                <div className="text-sm text-white/70">{option.description}</div>
              </button>
            ))}
          </div>
        )

      case 'experience':
        return (
          <div className="space-y-4">
            {experienceOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => updateFormData('experience', option.value)}
                className={`w-full p-4 rounded-lg border-2 text-left transition-custom ${
                  formData.experience === option.value
                    ? 'border-accent bg-accent/10'
                    : 'border-white/20 bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="font-medium text-white">{option.label}</div>
                <div className="text-sm text-white/70">{option.description}</div>
              </button>
            ))}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-8">
        {/* Progress bar */}
        <div className="flex justify-between text-sm text-white/70 mb-2">
          <span>Step {currentStep + 1} of {steps.length}</span>
          <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-accent to-primary h-2 rounded-full transition-all duration-500 ease-in-out"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">
            {steps[currentStep].title}
          </h1>
          <p className="text-white/70">
            {steps[currentStep].subtitle}
          </p>
        </div>

        <div className="mb-8">
          {renderStepContent()}
        </div>

        <div className="flex justify-between">
          <CTAButton
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
            className={currentStep === 0 ? 'invisible' : ''}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </CTAButton>

          <CTAButton
            onClick={nextStep}
            disabled={!canProceed()}
          >
            {currentStep === steps.length - 1 ? 'Get Started' : 'Continue'}
            <ChevronRight className="w-4 h-4 ml-2" />
          </CTAButton>
        </div>
      </div>
    </div>
  )
}

export default UserOnboardingWizard