import React from 'react'
import { User, Trophy, Target, Calendar, BookOpen, Shield, TrendingUp } from 'lucide-react'
import ProgressBar from '../components/ProgressBar'
import CTAButton from '../components/CTAButton'
import { useUser } from '../context/UserContext'

const ProfilePage = () => {
  const { user, personalizedPath, learningProgress, scamAnalysisHistory } = useUser()

  if (!user) {
    return (
      <div className="min-h-screen py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-8">
            <User className="w-16 h-16 text-white/50 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-4">
              Create Your Profile
            </h1>
            <p className="text-white/70 mb-6">
              Complete our quick onboarding to track your learning progress and get personalized recommendations.
            </p>
            <CTAButton to="/onboarding" className="text-lg px-8 py-4">
              Get Started
            </CTAButton>
          </div>
        </div>
      </div>
    )
  }

  // Calculate stats
  const completedModules = Object.keys(learningProgress).filter(
    moduleId => learningProgress[moduleId]?.completed
  )
  const pathProgress = personalizedPath.length > 0 
    ? (completedModules.filter(id => personalizedPath.some(module => module.id === id)).length / personalizedPath.length) * 100
    : 0

  const scamAnalysisCount = scamAnalysisHistory.length
  const highRiskDetected = scamAnalysisHistory.filter(
    analysis => analysis.result.color === 'danger'
  ).length

  const joinDate = new Date(user.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  const achievements = [
    {
      id: 'first_module',
      title: 'First Steps',
      description: 'Completed your first learning module',
      icon: BookOpen,
      earned: completedModules.length > 0,
      date: completedModules.length > 0 ? learningProgress[completedModules[0]]?.completedAt : null
    },
    {
      id: 'path_half',
      title: 'Halfway There',
      description: 'Completed 50% of your learning path',
      icon: Target,
      earned: pathProgress >= 50,
      date: pathProgress >= 50 ? new Date().toISOString() : null
    },
    {
      id: 'scam_detector',
      title: 'Scam Hunter',
      description: 'Used the scam detector 5 times',
      icon: Shield,
      earned: scamAnalysisCount >= 5,
      date: scamAnalysisCount >= 5 ? scamAnalysisHistory[4]?.timestamp : null
    },
    {
      id: 'security_expert',
      title: 'Security Expert',
      description: 'Detected 3 high-risk scams',
      icon: Trophy,
      earned: highRiskDetected >= 3,
      date: highRiskDetected >= 3 ? new Date().toISOString() : null
    }
  ]

  const earnedAchievements = achievements.filter(a => a.earned)

  return (
    <div className="min-h-screen py-8 px-6">
      <div className="max-w-screen-xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-8 mb-8">
          <div className="flex items-start space-x-6">
            <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white mb-2">Your Crypto Journey</h1>
              <div className="text-white/70 space-y-1">
                <p>Risk Tolerance: <span className="text-white capitalize">{user.riskTolerance}</span></p>
                <p>Goals: <span className="text-white">{user.investmentGoals.join(', ')}</span></p>
                <p>Member since: <span className="text-white">{joinDate}</span></p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white/50 text-sm mb-1">Membership</div>
              <div className={`px-3 py-1 rounded-full text-sm ${
                user.premiumStatus 
                  ? 'bg-accent/20 text-accent' 
                  : 'bg-white/10 text-white/70'
              }`}>
                {user.premiumStatus ? 'Premium' : 'Free'}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 text-center">
            <BookOpen className="w-8 h-8 text-accent mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">{completedModules.length}</div>
            <div className="text-white/70 text-sm">Modules Completed</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 text-center">
            <Target className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">{Math.round(pathProgress)}%</div>
            <div className="text-white/70 text-sm">Path Progress</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 text-center">
            <Shield className="w-8 h-8 text-success mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">{scamAnalysisCount}</div>
            <div className="text-white/70 text-sm">Scam Checks</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 text-center">
            <Trophy className="w-8 h-8 text-warning mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">{earnedAchievements.length}</div>
            <div className="text-white/70 text-sm">Achievements</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Learning Progress */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
              <TrendingUp className="w-5 h-5 mr-3" />
              Learning Progress
            </h2>
            
            <div className="mb-6">
              <ProgressBar value={pathProgress} variant="linear" />
            </div>
            
            <div className="space-y-4">
              <h3 className="font-medium text-white">Your Personalized Path:</h3>
              {personalizedPath.length > 0 ? (
                <div className="space-y-2">
                  {personalizedPath.map((module) => (
                    <div 
                      key={module.id}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        learningProgress[module.id]?.completed
                          ? 'bg-success/10 border border-success/30'
                          : 'bg-white/5 border border-white/10'
                      }`}
                    >
                      <span className="text-white text-sm">{module.title}</span>
                      {learningProgress[module.id]?.completed && (
                        <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-white/60 text-center py-4">
                  Complete onboarding to get your personalized learning path.
                </div>
              )}
            </div>
            
            <div className="mt-6">
              <CTAButton to="/learn" variant="outline" className="w-full">
                Continue Learning
              </CTAButton>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Trophy className="w-5 h-5 mr-3" />
              Achievements
            </h2>
            
            <div className="space-y-4">
              {achievements.map((achievement) => {
                const Icon = achievement.icon
                return (
                  <div 
                    key={achievement.id}
                    className={`flex items-center space-x-4 p-4 rounded-lg border ${
                      achievement.earned
                        ? 'bg-accent/10 border-accent/30'
                        : 'bg-white/5 border-white/10 opacity-50'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      achievement.earned
                        ? 'bg-accent text-white'
                        : 'bg-white/10 text-white/50'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-white">{achievement.title}</h3>
                      <p className="text-white/70 text-sm">{achievement.description}</p>
                      {achievement.earned && achievement.date && (
                        <p className="text-accent text-xs mt-1">
                          Earned on {new Date(achievement.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        {scamAnalysisHistory.length > 0 && (
          <div className="mt-8">
            <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <Calendar className="w-5 h-5 mr-3" />
                Recent Activity
              </h2>
              
              <div className="space-y-3">
                {scamAnalysisHistory.slice(0, 5).map((analysis) => (
                  <div 
                    key={analysis.logId}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10"
                  >
                    <div className="flex items-center space-x-3">
                      <Shield className={`w-4 h-4 ${
                        analysis.result.color === 'danger' ? 'text-danger' :
                        analysis.result.color === 'warning' ? 'text-warning' :
                        'text-success'
                      }`} />
                      <div>
                        <div className="text-white text-sm">Scam analysis completed</div>
                        <div className="text-white/60 text-xs">
                          Risk: {analysis.result.riskLevel}
                        </div>
                      </div>
                    </div>
                    <div className="text-white/50 text-xs">
                      {new Date(analysis.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Upgrade CTA */}
        {!user.premiumStatus && (
          <div className="mt-8">
            <div className="bg-gradient-to-r from-accent/20 to-primary/20 backdrop-blur-md rounded-2xl border border-white/20 p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Unlock Premium Features
              </h3>
              <p className="text-white/70 mb-6 max-w-2xl mx-auto">
                Get advanced scam analysis, personalized coaching, and exclusive educational content 
                for just $7/month.
              </p>
              <CTAButton className="text-lg px-8 py-4">
                Upgrade to Premium
              </CTAButton>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProfilePage