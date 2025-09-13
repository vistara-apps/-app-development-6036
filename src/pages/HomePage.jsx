import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Shield, Wallet, TrendingUp, Users, Award } from 'lucide-react'
import CTAButton from '../components/CTAButton'
import { useUser } from '../context/UserContext'

const HomePage = () => {
  const { user } = useUser()

  const features = [
    {
      icon: BookOpen,
      title: 'Jargon-Free Learning',
      description: 'Understand crypto concepts in simple, everyday language with analogies and visuals.',
      color: 'text-accent'
    },
    {
      icon: Shield,
      title: 'Scam Detection',
      description: 'Protect yourself with our AI-powered tool that identifies crypto scams and red flags.',
      color: 'text-primary'
    },
    {
      icon: Wallet,
      title: 'Secure Setup Guides',
      description: 'Step-by-step visual guides to safely set up and manage your crypto wallets.',
      color: 'text-success'
    },
    {
      icon: TrendingUp,
      title: 'Personalized Paths',
      description: 'Get a tailored learning journey based on your goals and risk tolerance.',
      color: 'text-warning'
    }
  ]

  const stats = [
    { number: '10,000+', label: 'Users Protected', icon: Users },
    { number: '500+', label: 'Scams Detected', icon: Shield },
    { number: '95%', label: 'Success Rate', icon: Award }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-screen-xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Navigate the crypto world with
              <span className="block bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                clarity and confidence
              </span>
            </h1>
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              Master cryptocurrency with jargon-free education, personalized learning paths, 
              and powerful scam detection tools designed for beginners.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {user ? (
                <CTAButton to="/learn" className="text-lg px-8 py-4">
                  Continue Learning
                </CTAButton>
              ) : (
                <CTAButton to="/onboarding" className="text-lg px-8 py-4">
                  Get Started Free
                </CTAButton>
              )}
              <CTAButton to="/scam-detector" variant="secondary" className="text-lg px-8 py-4">
                Try Scam Detector
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Everything you need to succeed in crypto
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              From basic concepts to advanced security, we've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div 
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 hover:bg-white/15 transition-custom animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className={`w-12 h-12 ${feature.color} mb-4`} />
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-white/70">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-screen-xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="space-y-4">
                    <Icon className="w-12 h-12 text-accent mx-auto" />
                    <div className="text-4xl font-bold text-white">{stat.number}</div>
                    <div className="text-white/70">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-screen-xl mx-auto text-center">
          <div className="bg-gradient-to-r from-accent/20 to-primary/20 backdrop-blur-md rounded-2xl border border-white/20 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to start your crypto journey?
            </h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Join thousands of users who are learning crypto the right way - safely and simply.
            </p>
            {user ? (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <CTAButton to="/learn" className="text-lg px-8 py-4">
                  Continue Learning
                </CTAButton>
                <CTAButton to="/profile" variant="outline" className="text-lg px-8 py-4">
                  View Progress
                </CTAButton>
              </div>
            ) : (
              <CTAButton to="/onboarding" className="text-lg px-8 py-4">
                Get Started Free - No Credit Card Required
              </CTAButton>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage