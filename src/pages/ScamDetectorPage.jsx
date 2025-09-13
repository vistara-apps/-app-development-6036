import React, { useState } from 'react'
import { Shield, AlertTriangle, CheckCircle, TrendingUp, Users, Award } from 'lucide-react'
import ScamAnalysisForm from '../components/ScamAnalysisForm'
import CTAButton from '../components/CTAButton'

export default function ScamDetectorPage() {
  const [showUpgrade, setShowUpgrade] = useState(false)

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-gradient-to-br from-danger to-warning rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield size={32} className="text-white" />
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Crypto Scam Detector
        </h1>
        <p className="text-text-secondary body-large max-w-2xl mx-auto">
          Protect yourself from crypto scams with our AI-powered analysis tool. 
          Scan URLs, messages, and project descriptions for red flags before you invest.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-surface rounded-xl shadow-card p-6 text-center">
          <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center mx-auto mb-3">
            <Shield size={24} className="text-white" />
          </div>
          <div className="text-2xl font-bold text-text-primary mb-1">50,000+</div>
          <div className="text-text-secondary small">Scams Detected</div>
        </div>
        <div className="bg-surface rounded-xl shadow-card p-6 text-center">
          <div className="w-12 h-12 bg-warning rounded-full flex items-center justify-center mx-auto mb-3">
            <TrendingUp size={24} className="text-white" />
          </div>
          <div className="text-2xl font-bold text-text-primary mb-1">$50M+</div>
          <div className="text-text-secondary small">Funds Protected</div>
        </div>
        <div className="bg-surface rounded-xl shadow-card p-6 text-center">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
            <Users size={24} className="text-white" />
          </div>
          <div className="text-2xl font-bold text-text-primary mb-1">25,000+</div>
          <div className="text-text-secondary small">Users Protected</div>
        </div>
      </div>

      {/* Main Analysis Tool */}
      <div className="mb-16">
        <ScamAnalysisForm />
      </div>

      {/* Common Scam Types */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">
          Common Crypto Scams to Watch Out For
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-surface rounded-xl shadow-card p-6">
            <div className="flex items-center mb-4">
              <AlertTriangle size={24} className="text-danger mr-3" />
              <h3 className="font-semibold text-text-primary">Fake Exchanges</h3>
            </div>
            <p className="text-text-secondary small mb-4">
              Websites that look like legitimate exchanges but steal your deposits.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Misspelled domain names</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>No proper licensing info</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Unrealistic trading bonuses</span>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-xl shadow-card p-6">
            <div className="flex items-center mb-4">
              <AlertTriangle size={24} className="text-danger mr-3" />
              <h3 className="font-semibold text-text-primary">Ponzi Schemes</h3>
            </div>
            <p className="text-text-secondary small mb-4">
              "Investments" that pay existing investors with new investor money.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Guaranteed high returns</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Referral bonuses</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Pressure to recruit others</span>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-xl shadow-card p-6">
            <div className="flex items-center mb-4">
              <AlertTriangle size={24} className="text-danger mr-3" />
              <h3 className="font-semibold text-text-primary">Fake Wallets</h3>
            </div>
            <p className="text-text-secondary small mb-4">
              Malicious wallet apps that steal your private keys and funds.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Not from official sources</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Ask for seed phrases online</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Poor reviews or no reviews</span>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-xl shadow-card p-6">
            <div className="flex items-center mb-4">
              <AlertTriangle size={24} className="text-danger mr-3" />
              <h3 className="font-semibold text-text-primary">Phishing Attacks</h3>
            </div>
            <p className="text-text-secondary small mb-4">
              Fake emails or websites trying to steal your login credentials.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Urgent action required</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Suspicious sender addresses</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Links to fake websites</span>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-xl shadow-card p-6">
            <div className="flex items-center mb-4">
              <AlertTriangle size={24} className="text-danger mr-3" />
              <h3 className="font-semibold text-text-primary">Pump and Dump</h3>
            </div>
            <p className="text-text-secondary small mb-4">
              Coordinated efforts to artificially inflate a token's price, then sell.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Sudden price spikes</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Heavy social media promotion</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Limited use case or utility</span>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-xl shadow-card p-6">
            <div className="flex items-center mb-4">
              <AlertTriangle size={24} className="text-danger mr-3" />
              <h3 className="font-semibold text-text-primary">Romance Scams</h3>
            </div>
            <p className="text-text-secondary small mb-4">
              Fake relationships on dating apps to manipulate victims into sending crypto.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Quick progression to love</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Never wants to meet in person</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-danger rounded-full mr-2" />
                <span>Financial emergencies</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Upgrade CTA */}
      <div className="bg-gradient-to-r from-primary to-purple-600 rounded-xl p-8 text-center text-white">
        <Award size={48} className="mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-4">Get Advanced Scam Protection</h2>
        <p className="body-large opacity-90 mb-6 max-w-2xl mx-auto">
          Upgrade to Premium for advanced analysis, real-time alerts, and protection against the latest scam techniques.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="flex items-center justify-center space-x-2">
            <CheckCircle size={20} />
            <span>Deep URL Analysis</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <CheckCircle size={20} />
            <span>Real-time Scam Database</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <CheckCircle size={20} />
            <span>Priority Support</span>
          </div>
        </div>
        <CTAButton variant="secondary" size="lg" onClick={() => setShowUpgrade(true)}>
          Upgrade to Premium - $7/month
        </CTAButton>
      </div>

      {/* Upgrade Modal */}
      {showUpgrade && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-xl p-8 max-w-md w-full">
            <h3 className="text-xl font-bold text-text-primary mb-4">Upgrade to Premium</h3>
            <p className="text-text-secondary mb-6">
              This is a demo app. In a real implementation, this would connect to a payment processor.
            </p>
            <div className="flex space-x-3">
              <CTAButton variant="outline" className="flex-1" onClick={() => setShowUpgrade(false)}>
                Maybe Later
              </CTAButton>
              <CTAButton variant="primary" className="flex-1" onClick={() => setShowUpgrade(false)}>
                Demo: "Upgraded"
              </CTAButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}