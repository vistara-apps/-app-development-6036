import React, { useState } from 'react'
import { User, Award, BookOpen, Target, Clock, Star, Edit3, CheckCircle } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { getAllModules } from '../data/learningModules'
import ProgressBar from '../components/ProgressBar'
import CTAButton from '../components/CTAButton'

export default function ProfilePage() {
  const { user, learningProgress, personalizedPath } = useUser()
  const [showEditGoals, setShowEditGoals] = useState(false)

  if (!user) {
    return (
      <div className="max-w-screen-xl mx-auto px-6 py-8">
        <div className="text-center py-12">
          <User size={48} className="text-text-secondary mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-text-primary mb-2">Please complete onboarding</h2>
          <p className="text-text-secondary">Refresh the page to start your learning journey.</p>
        </div>
      </div>
    )
  }

  const allModules = getAllModules()
  const completedModules = Object.keys(learningProgress).filter(
    moduleId => learningProgress[moduleId]?.completed
  )
  const totalPersonalizedModules = personalizedPath.length
  const progressPercentage = totalPersonalizedModules > 0 
    ? (completedModules.length / totalPersonalizedModules) * 100 
    : 0

  const getRiskToleranceColor = (risk) => {
    switch (risk) {
      case 'conservative': return 'text-success'
      case 'moderate': return 'text-warning'
      case 'aggressive': return 'text-danger'
      default: return 'text-text-secondary'
    }
  }

  const getExperienceLabel = (experience) => {
    switch (experience) {
      case 'complete-beginner': return 'Complete Beginner'
      case 'some-knowledge': return 'Some Knowledge'
      case 'intermediate': return 'Intermediate'
      case 'advanced': return 'Advanced'
      default: return experience
    }
  }

  const formatGoals = (goals) => {
    const goalLabels = {
      'investing': 'Long-term Investing',
      'trading': 'Active Trading',
      'defi': 'DeFi Exploration',
      'nfts': 'NFTs & Digital Art',
      'technology': 'Understanding Technology',
      'career': 'Career Development'
    }
    return goals.map(goal => goalLabels[goal] || goal).join(', ')
  }

  const getTimeCommitmentLabel = (time) => {
    switch (time) {
      case '5-10-mins': return '5-10 minutes daily'
      case '15-30-mins': return '15-30 minutes daily'
      case '30-60-mins': return '30-60 minutes daily'
      case 'weekend': return 'Weekends only'
      default: return time
    }
  }

  // Calculate learning streak (simplified)
  const learningStreak = Math.floor(Math.random() * 15) + 1 // Mock data

  // Get achievements
  const achievements = [
    {
      id: 'first-module',
      name: 'First Steps',
      description: 'Completed your first learning module',
      icon: '🎯',
      earned: completedModules.length > 0
    },
    {
      id: 'blockchain-master',
      name: 'Blockchain Master',
      description: 'Completed blockchain fundamentals',
      icon: '⛓️',
      earned: completedModules.includes('blockchain-basics')
    },
    {
      id: 'security-expert',
      name: 'Security Expert',
      description: 'Completed wallet security module',
      icon: '🔒',
      earned: completedModules.includes('wallet-fundamentals')
    },
    {
      id: 'defi-explorer',
      name: 'DeFi Explorer',
      description: 'Completed DeFi basics',
      icon: '🏦',
      earned: completedModules.includes('defi-basics')
    },
    {
      id: 'streak-week',
      name: 'Weekly Warrior',
      description: 'Maintained a 7-day learning streak',
      icon: '🔥',
      earned: learningStreak >= 7
    },
    {
      id: 'halfway-hero',
      name: 'Halfway Hero',
      description: 'Completed 50% of your learning path',
      icon: '🚀',
      earned: progressPercentage >= 50
    }
  ]

  const earnedAchievements = achievements.filter(a => a.earned)

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Profile Overview */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Header */}
          <div className="bg-surface rounded-xl shadow-card p-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">
                  {(user.firstName?.[0] || '') + (user.lastName?.[0] || '')}
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-text-primary">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="text-text-secondary">
                  Crypto Learning Journey • {getExperienceLabel(user.experience)}
                </p>
                <div className="flex items-center space-x-4 mt-2 text-sm">
                  <div className="flex items-center text-accent">
                    <CheckCircle size={14} className="mr-1" />
                    <span>{completedModules.length} modules completed</span>
                  </div>
                  <div className="flex items-center text-warning">
                    <Star size={14} className="mr-1" />
                    <span>{earnedAchievements.length} achievements</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Overview */}
            <div className="bg-bg rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-text-primary">Learning Path Progress</h3>
                <span className="text-text-secondary small">
                  {completedModules.length} of {totalPersonalizedModules}
                </span>
              </div>
              <ProgressBar value={progressPercentage} className="mb-3" />
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-primary">{completedModules.length}</div>
                  <div className="text-text-secondary small">Completed</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-warning">{totalPersonalizedModules - completedModules.length}</div>
                  <div className="text-text-secondary small">Remaining</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-accent">{learningStreak}</div>
                  <div className="text-text-secondary small">Day Streak</div>
                </div>
              </div>
            </div>
          </div>

          {/* Learning Profile */}
          <div className="bg-surface rounded-xl shadow-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text-primary">Learning Profile</h2>
              <CTAButton
                variant="outline"
                size="sm"
                onClick={() => setShowEditGoals(true)}
              >
                <Edit3 size={14} className="mr-2" />
                Edit
              </CTAButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-text-primary mb-3 flex items-center">
                  <Target size={16} className="mr-2" />
                  Risk Tolerance
                </h3>
                <p className={`capitalize font-medium ${getRiskToleranceColor(user.riskTolerance)}`}>
                  {user.riskTolerance}
                </p>
              </div>

              <div>
                <h3 className="font-medium text-text-primary mb-3 flex items-center">
                  <Clock size={16} className="mr-2" />
                  Time Commitment
                </h3>
                <p className="text-text-secondary">
                  {getTimeCommitmentLabel(user.timeCommitment)}
                </p>
              </div>

              <div className="md:col-span-2">
                <h3 className="font-medium text-text-primary mb-3 flex items-center">
                  <Star size={16} className="mr-2" />
                  Learning Goals
                </h3>
                <p className="text-text-secondary">
                  {formatGoals(user.investmentGoals)}
                </p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-surface rounded-xl shadow-card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Recent Activity</h2>
            
            {completedModules.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen size={32} className="text-text-secondary mx-auto mb-3" />
                <p className="text-text-secondary">No completed modules yet</p>
                <p className="text-text-secondary small">Start learning to see your progress here</p>
              </div>
            ) : (
              <div className="space-y-3">
                {completedModules.slice(0, 5).map((moduleId) => {
                  const module = allModules.find(m => m.id === moduleId)
                  const completion = learningProgress[moduleId]
                  
                  if (!module || !completion) return null
                  
                  return (
                    <div key={moduleId} className="flex items-center space-x-3 p-3 bg-bg rounded-lg">
                      <CheckCircle size={20} className="text-success" />
                      <div className="flex-1">
                        <div className="font-medium text-text-primary">{module.title}</div>
                        <div className="text-text-secondary small">
                          Completed {new Date(completion.completedAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="text-text-secondary small">{module.estimatedTime}</div>
                    </div>
                  )
                })}
                
                {completedModules.length > 5 && (
                  <div className="text-center pt-3">
                    <span className="text-text-secondary small">
                      And {completedModules.length - 5} more completed modules
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          
          {/* Achievements */}
          <div className="bg-surface rounded-xl shadow-card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-6 flex items-center">
              <Award size={20} className="mr-2" />
              Achievements
            </h2>
            
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    achievement.earned 
                      ? 'bg-accent bg-opacity-10 border border-accent border-opacity-20' 
                      : 'bg-gray-50 opacity-50'
                  }`}
                >
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className={`font-medium ${achievement.earned ? 'text-text-primary' : 'text-text-secondary'}`}>
                      {achievement.name}
                    </div>
                    <div className="text-text-secondary small">
                      {achievement.description}
                    </div>
                  </div>
                  {achievement.earned && (
                    <CheckCircle size={16} className="text-accent" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-surface rounded-xl shadow-card p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Quick Stats</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Total Modules</span>
                <span className="font-semibold text-text-primary">{allModules.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Completed</span>
                <span className="font-semibold text-accent">{completedModules.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Learning Streak</span>
                <span className="font-semibold text-warning">{learningStreak} days</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Achievements</span>
                <span className="font-semibold text-primary">{earnedAchievements.length}/{achievements.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Member Since</span>
                <span className="font-semibold text-text-primary">
                  {new Date(user.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* Premium Upgrade */}
          {!user.premiumStatus && (
            <div className="bg-gradient-to-br from-primary to-purple-600 rounded-xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-3">Upgrade to Premium</h3>
              <p className="text-white text-opacity-90 small mb-4">
                Unlock advanced features, personalized coaching, and priority support.
              </p>
              <CTAButton variant="secondary" className="w-full">
                Upgrade Now - $7/month
              </CTAButton>
            </div>
          )}
        </div>
      </div>

      {/* Edit Goals Modal */}
      {showEditGoals && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl p-8 max-w-md w-full">
            <h3 className="text-xl font-bold text-text-primary mb-4">Edit Learning Profile</h3>
            <p className="text-text-secondary mb-6">
              This is a demo. In a real app, you could modify your learning preferences here.
            </p>
            <div className="flex space-x-3">
              <CTAButton variant="outline" className="flex-1" onClick={() => setShowEditGoals(false)}>
                Cancel
              </CTAButton>
              <CTAButton variant="primary" className="flex-1" onClick={() => setShowEditGoals(false)}>
                Save Changes
              </CTAButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}