import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import UserOnboardingWizard from '../components/UserOnboardingWizard'
import CTAButton from '../components/CTAButton'
import ProgressBar from '../components/ProgressBar'
import { BookOpen, Shield, Wallet, Star, TrendingUp, Users, ChevronRight } from 'lucide-react'

export default function HomePage() {
  const { user, isOnboarded, completeOnboarding, learningProgress, personalizedPath } = useUser()

  if (!isOnboarded) {
    return <UserOnboardingWizard onComplete={completeOnboarding} />
  }

  const completedModules = Object.keys(learningProgress).length
  const totalModules = personalizedPath.length
  const progressPercentage = totalModules > 0 ? (completedModules / totalModules) * 100 : 0

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-purple-800">
        <div className="absolute inset-0 bg-black opacity-20" />
        <div className="relative max-w-screen-xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="display mb-6 animate-fade-in">
                Navigate the crypto world with clarity and confidence
              </h1>
              <p className="body-large mb-8 opacity-90 animate-slide-up">
                Welcome back, {user?.firstName || 'Crypto Explorer'}! Continue your personalized learning journey with jargon-free explanations, scam detection tools, and secure wallet guides.
              </p>
              
              {/* Progress Card */}
              <div className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg rounded-xl p-6 mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Your Learning Progress</h3>
                  <span className="text-sm opacity-80">{completedModules} of {totalModules} modules</span>
                </div>
                <ProgressBar 
                  value={progressPercentage} 
                  variant="linear" 
                  className="mb-4"
                />
                <Link to="/learn">
                  <CTAButton variant="secondary" className="w-full">
                    Continue Learning
                    <ChevronRight size={16} className="ml-2" />
                  </CTAButton>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="glass-card rounded-2xl p-8 animate-fade-in">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-accent to-success rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Ready to Learn?</h3>
                  <p className="text-gray-200 small">Choose what interests you most</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <Link to="/learn" className="glass-card p-4 rounded-lg hover:bg-white hover:bg-opacity-20 transition-colors text-center">
                    <BookOpen size={24} className="text-white mx-auto mb-2" />
                    <span className="text-white small font-medium">Learn Basics</span>
                  </Link>
                  <Link to="/scam-detector" className="glass-card p-4 rounded-lg hover:bg-white hover:bg-opacity-20 transition-colors text-center">
                    <Shield size={24} className="text-white mx-auto mb-2" />
                    <span className="text-white small font-medium">Check for Scams</span>
                  </Link>
                  <Link to="/wallet-guide" className="glass-card p-4 rounded-lg hover:bg-white hover:bg-opacity-20 transition-colors text-center">
                    <Wallet size={24} className="text-white mx-auto mb-2" />
                    <span className="text-white small font-medium">Setup Wallet</span>
                  </Link>
                  <Link to="/profile" className="glass-card p-4 rounded-lg hover:bg-white hover:bg-opacity-20 transition-colors text-center">
                    <Star size={24} className="text-white mx-auto mb-2" />
                    <span className="text-white small font-medium">My Progress</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Everything you need to succeed in crypto
            </h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              From complete beginner to confident crypto user - we'll guide you every step of the way.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl bg-blue-50 border border-blue-100">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Jargon-Free Learning</h3>
              <p className="text-text-secondary small">
                Complex crypto concepts explained in simple terms with real-world analogies.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-green-50 border border-green-100">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Scam Detection</h3>
              <p className="text-text-secondary small">
                Analyze URLs and messages for red flags before you lose your hard-earned money.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-purple-50 border border-purple-100">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Secure Wallet Setup</h3>
              <p className="text-text-secondary small">
                Step-by-step guides to safely set up and manage your crypto wallets.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-orange-50 border border-orange-100">
              <div className="w-16 h-16 bg-warning rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Personalized Paths</h3>
              <p className="text-text-secondary small">
                Custom learning journeys based on your goals, risk tolerance, and experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-bg">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-text-secondary">Students Protected from Scams</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">50+</div>
              <div className="text-text-secondary">Learning Modules Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-warning mb-2">99%</div>
              <div className="text-text-secondary">User Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              What our students are saying
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-bg rounded-xl p-6 shadow-card">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">SA</span>
                </div>
                <div className="ml-3">
                  <div className="font-semibold text-text-primary">Sarah A.</div>
                  <div className="text-text-secondary small">Complete Beginner → DeFi User</div>
                </div>
              </div>
              <p className="text-text-secondary small">
                "I knew nothing about crypto 3 months ago. CryptoSensei's jargon-free approach helped me understand everything step by step. Now I'm confidently using DeFi protocols!"
              </p>
            </div>

            <div className="bg-bg rounded-xl p-6 shadow-card">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">MJ</span>
                </div>
                <div className="ml-3">
                  <div className="font-semibold text-text-primary">Mike J.</div>
                  <div className="text-text-secondary small">Avoided Multiple Scams</div>
                </div>
              </div>
              <p className="text-text-secondary small">
                "The scam detection tool saved me from losing $5,000 to a fake DeFi project. The red flags it identified were spot on. This app paid for itself instantly."
              </p>
            </div>

            <div className="bg-bg rounded-xl p-6 shadow-card">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">LR</span>
                </div>
                <div className="ml-3">
                  <div className="font-semibold text-text-primary">Lisa R.</div>
                  <div className="text-text-secondary small">Successful Investor</div>
                </div>
              </div>
              <p className="text-text-secondary small">
                "The personalized learning path was perfect for my goals. Instead of random YouTube videos, I had a structured plan that actually made sense."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-purple-600">
        <div className="max-w-screen-xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to become a crypto expert?
          </h2>
          <p className="body-large text-white opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of students who've transformed their crypto knowledge from zero to hero.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/learn">
              <CTAButton variant="secondary" size="lg">
                Start Learning for Free
              </CTAButton>
            </Link>
            <Link to="/scam-detector">
              <CTAButton variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                Try Scam Detector
              </CTAButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}