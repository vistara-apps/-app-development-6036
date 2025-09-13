import React from 'react'
import { BookOpen, Shield, TrendingUp, Wallet, Users, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

const Features = ({ onFeatureClick }) => {
  const features = [
    {
      id: 'learn',
      icon: BookOpen,
      title: 'Jargon-Free Learning',
      description: 'Understand crypto concepts through simple explanations, analogies, and visual guides.',
      color: 'crypto-purple',
      action: 'Start Learning'
    },
    {
      id: 'scam-detector',
      icon: Shield,
      title: 'Scam Detection',
      description: 'Analyze URLs and projects for red flags. Protect yourself from crypto scams.',
      color: 'danger',
      action: 'Check for Scams'
    },
    {
      id: 'paths',
      icon: TrendingUp,
      title: 'Personalized Paths',
      description: 'Get custom learning journeys based on your goals and experience level.',
      color: 'crypto-blue',
      action: 'Build My Path'
    },
    {
      id: 'wallets',
      icon: Wallet,
      title: 'Secure Wallets',
      description: 'Step-by-step guides for setting up and managing your crypto wallets safely.',
      color: 'crypto-gold',
      action: 'Setup Wallet'
    },
  ]

  const additionalFeatures = [
    {
      icon: Users,
      title: 'Community Support',
      description: 'Join thousands of learners on their crypto journey'
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Stay current with the latest crypto developments'
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-screen-xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need to{' '}
            <span className="text-gradient">master crypto</span>
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            From beginner basics to advanced strategies, we've got you covered with tools that actually work.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group glass-effect rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 cursor-pointer"
                onClick={() => onFeatureClick(feature.id)}
              >
                <div className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center bg-${feature.color}/20`}>
                  <Icon className={`w-6 h-6 text-${feature.color}`} />
                </div>
                
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-crypto-purple transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-white/70 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                
                <button className="text-crypto-purple font-semibold hover:text-crypto-blue transition-colors flex items-center space-x-2 group">
                  <span>{feature.action}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </motion.div>
            )
          })}
        </div>

        {/* Additional Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {additionalFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (features.length + index) * 0.1 }}
                className="flex items-center space-x-4 glass-effect rounded-xl p-6"
              >
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-crypto-purple" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                  <p className="text-sm text-white/70">{feature.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-white">
              Ready to become a crypto expert?
            </h3>
            <p className="text-white/70 mb-6">
              Join thousands of users who are learning crypto the smart way.
            </p>
            <button
              onClick={() => onFeatureClick('paths')}
              className="crypto-gradient text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features