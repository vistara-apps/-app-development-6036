import React, { useState } from 'react'
import { User, Award, TrendingUp, Shield, Settings, Edit3, CheckCircle } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { motion } from 'framer-motion'

const UserProfile = () => {
  const { user, learningProgress, completedModules, updateUser } = useUser()
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState(user || {})

  const achievements = [
    {
      id: 'first-module',
      title: 'Getting Started',
      description: 'Completed your first learning module',
      icon: '🎯',
      unlocked: completedModules.length >= 1
    },
    {
      id: 'security-focused',
      title: 'Security Expert',
      description: 'Completed all security modules',
      icon: '🛡️',
      unlocked: completedModules.includes('wallet-security') && completedModules.includes('scam-awareness')
    },
    {
      id: 'knowledge-seeker',
      title: 'Knowledge Seeker',
      description: 'Completed 10 learning modules',
      icon: '📚',
      unlocked: completedModules.length >= 10
    },
    {
      id: 'scam-detector',
      title: 'Scam Detector',
      description: 'Used the scam detection tool',
      icon: '🔍',
      unlocked: true // Would be tracked separately
    }
  ]

  const learningStats = [
    {
      label: 'Modules Completed',
      value: completedModules.length,
      total: 50,
      color: 'crypto-purple'
    },
    {
      label: 'Learning Streak',
      value: 7,
      total: null,
      color: 'crypto-gold',
      suffix: ' days'
    },
    {
      label: 'Achievements',
      value: achievements.filter(a => a.unlocked).length,
      total: achievements.length,
      color: 'crypto-blue'
    },
    {
      label: 'Scam Checks',
      value: 23,
      total: null,
      color: 'success',
      suffix: ' performed'
    }
  ]

  const handleSave = () => {
    updateUser(editForm)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditForm(user || {})
    setIsEditing(false)
  }

  if (!user) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-white/10 rounded-2xl flex items-center justify-center mb-6">
            <User className="w-8 h-8 text-white/60" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">No Profile Found</h2>
          <p className="text-white/70 mb-8">Complete the onboarding process to create your profile.</p>
          <button className="crypto-gradient text-white px-6 py-3 rounded-xl font-semibold">
            Get Started
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 mx-auto crypto-gradient rounded-2xl flex items-center justify-center mb-6">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Your <span className="text-gradient">Learning Profile</span>
          </h1>
          <p className="text-lg text-white/70">
            Track your progress and achievements in your crypto learning journey
          </p>
        </div>

        {/* Profile Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-effect rounded-2xl p-8 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Profile Information</h2>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center space-x-2 text-crypto-purple hover:text-crypto-blue transition-colors"
            >
              {isEditing ? <Settings className="w-5 h-5" /> : <Edit3 className="w-5 h-5" />}
              <span>{isEditing ? 'Cancel' : 'Edit'}</span>
            </button>
          </div>

          {isEditing ? (
            <div className="space-y-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Experience Level</label>
                <select
                  value={editForm.experience || ''}
                  onChange={(e) => setEditForm({ ...editForm, experience: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:border-crypto-purple focus:outline-none focus:ring-2 focus:ring-crypto-purple/20"
                >
                  <option value="complete-beginner">Complete Beginner</option>
                  <option value="some-knowledge">Some Knowledge</option>
                  <option value="basic-user">Basic User</option>
                  <option value="intermediate">Intermediate</option>
                </select>
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Risk Tolerance</label>
                <select
                  value={editForm.riskTolerance || ''}
                  onChange={(e) => setEditForm({ ...editForm, riskTolerance: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:border-crypto-purple focus:outline-none focus:ring-2 focus:ring-crypto-purple/20"
                >
                  <option value="conservative">Conservative</option>
                  <option value="moderate">Moderate</option>
                  <option value="aggressive">Aggressive</option>
                  <option value="very-aggressive">Very Aggressive</option>
                </select>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleSave}
                  className="crypto-gradient text-white px-6 py-3 rounded-xl font-semibold flex-1"
                >
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  className="glass-effect text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-all flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-white/60 mb-1">Experience Level</div>
                <div className="text-lg font-semibold text-white capitalize">
                  {user.experience?.replace('-', ' ') || 'Not set'}
                </div>
              </div>
              <div>
                <div className="text-sm text-white/60 mb-1">Risk Tolerance</div>
                <div className="text-lg font-semibold text-white capitalize">
                  {user.riskTolerance?.replace('-', ' ') || 'Not set'}
                </div>
              </div>
              <div>
                <div className="text-sm text-white/60 mb-1">Learning Goals</div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {user.goals?.map(goal => (
                    <span key={goal} className="text-xs px-2 py-1 bg-crypto-purple/20 text-crypto-purple rounded">
                      {goal.replace('-', ' ')}
                    </span>
                  )) || <span className="text-white/60">No goals set</span>}
                </div>
              </div>
              <div>
                <div className="text-sm text-white/60 mb-1">Member Since</div>
                <div className="text-lg font-semibold text-white">
                  December 2024
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Learning Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-effect rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-bold text-white mb-6">Learning Statistics</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {learningStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-2xl md:text-3xl font-bold text-${stat.color} mb-2`}>
                  {stat.value}{stat.suffix || ''}
                  {stat.total && <span className="text-white/60">/{stat.total}</span>}
                </div>
                <div className="text-sm text-white/70">{stat.label}</div>
                {stat.total && (
                  <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                    <div 
                      className={`bg-${stat.color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${(stat.value / stat.total) * 100}%` }}
                    ></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-effect rounded-2xl p-8 mb-8"
        >
          <div className="flex items-center space-x-3 mb-6">
            <Award className="w-6 h-6 text-crypto-gold" />
            <h2 className="text-xl font-bold text-white">Achievements</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className={`p-4 rounded-xl border-2 transition-all ${
                  achievement.unlocked
                    ? 'border-crypto-gold/30 bg-crypto-gold/10'
                    : 'border-white/20 bg-white/5'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`text-2xl ${achievement.unlocked ? 'grayscale-0' : 'grayscale'}`}>
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className={`font-semibold ${
                        achievement.unlocked ? 'text-white' : 'text-white/60'
                      }`}>
                        {achievement.title}
                      </h3>
                      {achievement.unlocked && (
                        <CheckCircle className="w-4 h-4 text-crypto-gold" />
                      )}
                    </div>
                    <p className={`text-sm ${
                      achievement.unlocked ? 'text-white/80' : 'text-white/50'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-effect rounded-2xl p-8"
        >
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-crypto-blue" />
            <h2 className="text-xl font-bold text-white">Recent Activity</h2>
          </div>
          
          <div className="space-y-4">
            {[
              {
                action: 'Completed module',
                item: 'Crypto Wallet Security',
                time: '2 hours ago',
                icon: CheckCircle,
                color: 'text-green-400'
              },
              {
                action: 'Scam check performed',
                item: 'Suspicious investment URL',
                time: '1 day ago',
                icon: Shield,
                color: 'text-crypto-purple'
              },
              {
                action: 'Started module',
                item: 'Introduction to DeFi',
                time: '2 days ago',
                icon: TrendingUp,
                color: 'text-crypto-blue'
              },
              {
                action: 'Achievement unlocked',
                item: 'Security Expert badge',
                time: '3 days ago',
                icon: Award,
                color: 'text-crypto-gold'
              }
            ].map((activity, index) => {
              const Icon = activity.icon
              return (
                <div key={index} className="flex items-center space-x-4 p-3 bg-white/5 rounded-xl">
                  <Icon className={`w-5 h-5 ${activity.color}`} />
                  <div className="flex-1">
                    <div className="text-white font-medium">
                      {activity.action}: <span className="text-crypto-purple">{activity.item}</span>
                    </div>
                    <div className="text-sm text-white/60">{activity.time}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default UserProfile