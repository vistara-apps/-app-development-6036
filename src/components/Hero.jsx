import React from 'react'
import { ArrowRight, Shield, BookOpen, TrendingUp, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = ({ onGetStarted }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 crypto-gradient rounded-full opacity-20 blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-crypto-blue/20 rounded-full opacity-30 blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-crypto-gold/20 rounded-full opacity-25 blur-2xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 glass-effect rounded-full px-4 py-2 mb-8">
            <Zap className="w-4 h-4 text-crypto-gold" />
            <span className="text-sm font-medium text-white/90">Trusted by 10k+ crypto beginners</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Navigate the{' '}
            <span className="text-gradient">crypto world</span>
            <br />
            with clarity and confidence
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Learn cryptocurrency without the jargon. Get personalized learning paths, 
            detect scams, and master secure wallet management—all in one place.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onGetStarted}
              className="group flex items-center space-x-2 crypto-gradient text-white px-8 py-4 rounded-xl font-semibold shadow-crypto hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="flex items-center space-x-2 glass-effect text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-200">
              <Shield className="w-5 h-5" />
              <span>Test Scam Detector</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-crypto-purple mb-2">50+</div>
              <div className="text-white/70">Learning Modules</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-crypto-blue mb-2">98%</div>
              <div className="text-white/70">Scam Detection Rate</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-crypto-gold mb-2">24/7</div>
              <div className="text-white/70">Learning Support</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero