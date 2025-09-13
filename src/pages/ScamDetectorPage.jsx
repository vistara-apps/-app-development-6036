import React, { useState } from 'react'
import { Shield, AlertTriangle, TrendingUp, Clock, ExternalLink } from 'lucide-react'
import ScamAnalysisForm from '../components/ScamAnalysisForm'
import CTAButton from '../components/CTAButton'
import { useUser } from '../context/UserContext'

const ScamDetectorPage = () => {
  const { user, scamAnalysisHistory, addScamAnalysis } = useUser()
  const [activeTab, setActiveTab] = useState('url')

  const handleAnalysis = (analysisData) => {
    addScamAnalysis(analysisData)
  }

  const commonScams = [
    {
      title: 'Fake Crypto Giveaways',
      description: 'Scammers impersonate celebrities offering to double your crypto',
      redFlags: ['Too good to be true', 'Urgency tactics', 'Celebrity impersonation'],
      risk: 'high'
    },
    {
      title: 'Phishing Websites',
      description: 'Fake websites that steal your login credentials and private keys',
      redFlags: ['Slightly different URLs', 'Poor design quality', 'Urgent security warnings'],
      risk: 'high'
    },
    {
      title: 'Investment Ponzi Schemes',
      description: 'Fake investment platforms promising guaranteed high returns',
      redFlags: ['Guaranteed profits', 'Referral bonuses', 'No clear business model'],
      risk: 'high'
    },
    {
      title: 'Tech Support Scams',
      description: 'Fake support agents asking for wallet access to "fix" issues',
      redFlags: ['Unsolicited contact', 'Requests for private keys', 'Urgent "security" issues'],
      risk: 'medium'
    }
  ]

  const recentScamTrends = [
    {
      trend: 'AI-Generated Fake Videos',
      description: 'Deepfake videos of celebrities promoting crypto schemes',
      impact: 'High',
      date: '2024-01-15'
    },
    {
      trend: 'Fake Mobile Apps',
      description: 'Malicious apps mimicking popular crypto wallets',
      impact: 'Medium',
      date: '2024-01-10'
    },
    {
      trend: 'Social Media Impersonation',
      description: 'Fake accounts of crypto influencers promoting scams',
      impact: 'High',
      date: '2024-01-05'
    }
  ]

  return (
    <div className="min-h-screen py-8 px-6">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-danger to-warning rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Crypto Scam Detector
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Protect yourself from crypto scams with our intelligent analysis tool. 
            Check URLs, messages, and project descriptions for red flags.
          </p>
        </div>

        {/* Analysis Tool */}
        <div className="mb-16">
          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-white mb-4">Analyze for Scams</h2>
              <div className="flex space-x-4 mb-6">
                <button
                  onClick={() => setActiveTab('url')}
                  className={`px-4 py-2 rounded-lg transition-custom ${
                    activeTab === 'url'
                      ? 'bg-primary text-white'
                      : 'bg-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  Check URL
                </button>
                <button
                  onClick={() => setActiveTab('text')}
                  className={`px-4 py-2 rounded-lg transition-custom ${
                    activeTab === 'text'
                      ? 'bg-primary text-white'
                      : 'bg-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  Analyze Text
                </button>
              </div>
            </div>
            
            <ScamAnalysisForm 
              variant={activeTab} 
              onAnalyze={handleAnalysis}
            />
          </div>
        </div>

        {/* Analysis History */}
        {user && scamAnalysisHistory.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
              <Clock className="w-6 h-6 mr-3" />
              Recent Analysis History
            </h2>
            <div className="space-y-4">
              {scamAnalysisHistory.slice(0, 5).map((analysis) => (
                <div 
                  key={analysis.logId}
                  className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`w-3 h-3 rounded-full ${
                          analysis.result.color === 'danger' ? 'bg-danger' :
                          analysis.result.color === 'warning' ? 'bg-warning' :
                          'bg-success'
                        }`} />
                        <span className="text-white font-medium">
                          Risk Level: {analysis.result.riskLevel}
                        </span>
                        <span className="text-xs text-white/50">
                          {new Date(analysis.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-white/70 text-sm truncate">
                        {analysis.input}
                      </p>
                    </div>
                    {analysis.type === 'url' && (
                      <button
                        onClick={() => window.open(analysis.input, '_blank')}
                        className="text-white/50 hover:text-white ml-4"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Common Scams Education */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <AlertTriangle className="w-6 h-6 mr-3" />
            Common Crypto Scams to Watch For
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {commonScams.map((scam, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">{scam.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    scam.risk === 'high' ? 'bg-danger/20 text-danger' :
                    scam.risk === 'medium' ? 'bg-warning/20 text-warning' :
                    'bg-success/20 text-success'
                  }`}>
                    {scam.risk.toUpperCase()} RISK
                  </span>
                </div>
                <p className="text-white/70 mb-4">{scam.description}</p>
                <div>
                  <h4 className="text-sm font-medium text-white mb-2">Red Flags:</h4>
                  <ul className="space-y-1">
                    {scam.redFlags.map((flag, flagIndex) => (
                      <li key={flagIndex} className="text-sm text-white/60 flex items-start">
                        <span className="text-danger mr-2">•</span>
                        {flag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Scam Trends */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-3" />
            Recent Scam Trends
          </h2>
          <div className="space-y-4">
            {recentScamTrends.map((trend, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-white font-medium">{trend.trend}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        trend.impact === 'High' ? 'bg-danger/20 text-danger' :
                        'bg-warning/20 text-warning'
                      }`}>
                        {trend.impact} Impact
                      </span>
                    </div>
                    <p className="text-white/70 text-sm">{trend.description}</p>
                  </div>
                  <div className="text-xs text-white/50">
                    {new Date(trend.date).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Educational CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur-md rounded-2xl border border-white/20 p-8">
            <Shield className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">
              Stay Protected with Knowledge
            </h3>
            <p className="text-white/70 mb-6 max-w-2xl mx-auto">
              The best defense against crypto scams is education. Learn more about security 
              best practices and how to identify threats.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton to="/learn">
                Learn Security Best Practices
              </CTAButton>
              <CTAButton to="/wallet-guide" variant="outline">
                Secure Wallet Setup Guide
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScamDetectorPage