import React, { useState } from 'react'
import { ArrowRight, ArrowLeft, CheckCircle, Target, TrendingUp, Shield, Wallet } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { motion } from 'framer-motion'

const PersonalizedPath = () => {
  const { user, updateUser } = useUser()
  const [currentStep, setCurrentStep] = useState(user ? 3 : 0)
  const [answers, setAnswers] = useState(user || {})

  const questions = [
    {
      id: 'experience',
      title: 'What\'s your crypto experience level?',
      subtitle: 'Help us understand where you\'re starting from',
      options: [
        { value: 'complete-beginner', label: 'Complete Beginner', desc: 'Never owned or used crypto before' },
        { value: 'some-knowledge', label: 'Some Knowledge', desc: 'Read about crypto but haven\'t invested' },
        { value: 'basic-user', label: 'Basic User', desc: 'Own some crypto, basic understanding' },
        { value: 'intermediate', label: 'Intermediate', desc: 'Active trader/investor with good knowledge' }
      ]
    },
    {
      id: 'goals',
      title: 'What are your main crypto goals?',
      subtitle: 'Select all that apply to personalize your learning',
      multiple: true,
      options: [
        { value: 'long-term-investment', label: 'Long-term Investment', desc: 'Buy and hold for years' },
        { value: 'trading', label: 'Active Trading', desc: 'Buy and sell for profits' },
        { value: 'defi', label: 'DeFi Exploration', desc: 'Lending, staking, yield farming' },
        { value: 'nft', label: 'NFTs', desc: 'Collecting or creating NFTs' },
        { value: 'learning', label: 'Just Learning', desc: 'Understanding the technology' },
        { value: 'payments', label: 'Digital Payments', desc: 'Using crypto for transactions' }
      ]
    },
    {
      id: 'riskTolerance',
      title: 'What\'s your risk tolerance?',
      subtitle: 'This helps us recommend appropriate strategies',
      options: [
        { value: 'conservative', label: 'Conservative', desc: 'Prefer stable, low-risk investments' },
        { value: 'moderate', label: 'Moderate', desc: 'Balanced approach to risk and reward' },
        { value: 'aggressive', label: 'Aggressive', desc: 'Comfortable with high-risk, high-reward' },
        { value: 'very-aggressive', label: 'Very Aggressive', desc: 'Maximum risk for maximum potential' }
      ]
    }
  ]

  const handleAnswer = (questionId, value) => {
    const question = questions.find(q => q.id === questionId)
    
    if (question.multiple) {
      const currentValues = answers[questionId] || []
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value]
      
      setAnswers(prev => ({
        ...prev,
        [questionId]: newValues
      }))
    } else {
      setAnswers(prev => ({
        ...prev,
        [questionId]: value
      }))
    }
  }

  const generateLearningPath = () => {
    const { experience, goals, riskTolerance } = answers
    const selectedGoals = goals || []
    
    let modules = []
    
    // Always start with basics for beginners
    if (experience === 'complete-beginner' || experience === 'some-knowledge') {
      modules.push(
        { id: 'crypto-101', title: 'What is Cryptocurrency?', category: 'foundation', duration: '5 min' },
        { id: 'blockchain-basics', title: 'Understanding Blockchain', category: 'foundation', duration: '7 min' },
        { id: 'wallet-basics', title: 'Crypto Wallets Explained', category: 'foundation', duration: '8 min' }
      )
    }
    
    // Security is always important
    modules.push(
      { id: 'wallet-security', title: 'Crypto Wallet Security', category: 'security', duration: '10 min' },
      { id: 'scam-awareness', title: 'Identifying Crypto Scams', category: 'security', duration: '12 min' }
    )
    
    // Goal-specific modules
    if (selectedGoals.includes('long-term-investment')) {
      modules.push(
        { id: 'hodl-strategy', title: 'Long-term Investment Strategy', category: 'investing', duration: '15 min' },
        { id: 'dollar-cost-averaging', title: 'Dollar Cost Averaging', category: 'investing', duration: '10 min' }
      )
    }
    
    if (selectedGoals.includes('trading')) {
      modules.push(
        { id: 'trading-basics', title: 'Cryptocurrency Trading Basics', category: 'trading', duration: '20 min' },
        { id: 'technical-analysis', title: 'Reading Charts and Patterns', category: 'trading', duration: '25 min' }
      )
    }
    
    if (selectedGoals.includes('defi')) {
      modules.push(
        { id: 'defi-intro', title: 'Introduction to DeFi', category: 'defi', duration: '12 min' },
        { id: 'yield-farming', title: 'Yield Farming Explained', category: 'defi', duration: '18 min' },
        { id: 'defi-risks', title: 'DeFi Risks and Safety', category: 'defi', duration: '15 min' }
      )
    }
    
    if (selectedGoals.includes('nft')) {
      modules.push(
        { id: 'nft-basics', title: 'What are NFTs?', category: 'nft', duration: '8 min' },
        { id: 'nft-buying', title: 'How to Buy NFTs', category: 'nft', duration: '12 min' }
      )
    }
    
    // Risk-based additions
    if (riskTolerance === 'conservative') {
      modules.push(
        { id: 'stablecoins', title: 'Understanding Stablecoins', category: 'foundation', duration: '10 min' },
        { id: 'risk-management', title: 'Risk Management Strategies', category: 'investing', duration: '15 min' }
      )
    }
    
    if (riskTolerance === 'aggressive' || riskTolerance === 'very-aggressive') {
      modules.push(
        { id: 'altcoins', title: 'Exploring Altcoins', category: 'investing', duration: '20 min' },
        { id: 'leverage-trading', title: 'Leveraged Trading (Advanced)', category: 'trading', duration: '30 min' }
      )
    }
    
    return modules
  }

  const getProfileDescription = () => {
    const { experience, goals, riskTolerance } = answers
    const selectedGoals = goals || []
    
    let description = `You're a ${experience?.replace('-', ' ')} with ${riskTolerance} risk tolerance. `
    
    if (selectedGoals.length > 0) {
      description += `Your main interests are: ${selectedGoals.map(g => g.replace('-', ' ')).join(', ')}.`
    }
    
    return description
  }

  const currentQuestion = questions[currentStep]
  const isQuestionComplete = currentQuestion && (
    currentQuestion.multiple 
      ? answers[currentQuestion.id]?.length > 0
      : answers[currentQuestion.id]
  )

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Complete onboarding
      updateUser(answers)
      setCurrentStep(questions.length)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  // Onboarding flow
  if (currentStep < questions.length) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 flex items-center justify-center">
        <div className="max-w-2xl mx-auto w-full">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-white/60 mb-2">
              <span>Question {currentStep + 1} of {questions.length}</span>
              <span>{Math.round(((currentStep + 1) / questions.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="crypto-gradient h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-effect rounded-2xl p-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              {currentQuestion.title}
            </h2>
            <p className="text-white/70 mb-8">{currentQuestion.subtitle}</p>

            <div className="space-y-4 mb-8">
              {currentQuestion.options.map((option) => {
                const isSelected = currentQuestion.multiple
                  ? answers[currentQuestion.id]?.includes(option.value)
                  : answers[currentQuestion.id] === option.value

                return (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(currentQuestion.id, option.value)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      isSelected
                        ? 'border-crypto-purple bg-crypto-purple/20 text-white'
                        : 'border-white/20 hover:border-white/40 text-white/80 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium mb-1">{option.label}</div>
                        <div className="text-sm opacity-80">{option.desc}</div>
                      </div>
                      {isSelected && <CheckCircle className="w-6 h-6 text-crypto-purple flex-shrink-0" />}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button
                onClick={handleBack}
                disabled={currentStep === 0}
                className="flex items-center space-x-2 px-6 py-3 rounded-xl font-medium text-white/70 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                onClick={handleNext}
                disabled={!isQuestionComplete}
                className="flex items-center space-x-2 crypto-gradient text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                <span>{currentStep === questions.length - 1 ? 'Create My Path' : 'Next'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  // Results page
  const learningPath = generateLearningPath()
  const categoryColors = {
    foundation: 'crypto-blue',
    security: 'danger',
    investing: 'crypto-purple',
    trading: 'warning',
    defi: 'accent',
    nft: 'crypto-gold'
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-16 h-16 mx-auto crypto-gradient rounded-2xl flex items-center justify-center mb-6">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Your <span className="text-gradient">Personalized Learning Path</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            {getProfileDescription()}
          </p>
        </motion.div>

        {/* Profile Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-effect rounded-2xl p-6 mb-8"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Your Learning Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-crypto-purple mb-1">
                {answers.experience?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </div>
              <div className="text-sm text-white/70">Experience Level</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-crypto-blue mb-1">
                {answers.riskTolerance?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </div>
              <div className="text-sm text-white/70">Risk Tolerance</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-crypto-gold mb-1">
                {answers.goals?.length || 0}
              </div>
              <div className="text-sm text-white/70">Focus Areas</div>
            </div>
          </div>
        </motion.div>

        {/* Learning Path */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-effect rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Your Custom Learning Modules</h3>
            <div className="text-sm text-white/70">
              {learningPath.length} modules • ~{learningPath.reduce((acc, module) => acc + parseInt(module.duration), 0)} min total
            </div>
          </div>

          <div className="space-y-4">
            {learningPath.map((module, index) => (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-crypto-purple/20 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-semibold text-crypto-purple">{index + 1}</span>
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium text-white">{module.title}</h4>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className={`text-xs px-2 py-1 rounded bg-${categoryColors[module.category]}/20 text-${categoryColors[module.category]}`}>
                      {module.category}
                    </span>
                    <span className="text-sm text-white/60">{module.duration}</span>
                  </div>
                </div>
                
                <ArrowRight className="w-5 h-5 text-white/40" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button className="flex items-center justify-center space-x-2 crypto-gradient text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all">
            <span>Start Learning Journey</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button 
            onClick={() => setCurrentStep(0)}
            className="flex items-center justify-center space-x-2 glass-effect text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all"
          >
            <span>Retake Assessment</span>
          </button>
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 glass-effect rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">💡 Learning Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/80">
            <div className="flex items-start space-x-2">
              <span className="text-crypto-purple mt-1">•</span>
              <span>Take your time with each module - understanding is more important than speed</span>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-crypto-purple mt-1">•</span>
              <span>Practice with small amounts before making larger investments</span>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-crypto-purple mt-1">•</span>
              <span>Join our community to ask questions and share experiences</span>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-crypto-purple mt-1">•</span>
              <span>Stay updated with the latest developments in crypto</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default PersonalizedPath