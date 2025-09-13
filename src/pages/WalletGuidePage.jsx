import React, { useState } from 'react'
import { Wallet, Smartphone, Monitor, HardDrive, Shield, ChevronRight, ExternalLink } from 'lucide-react'
import CTAButton from '../components/CTAButton'

const WalletGuidePage = () => {
  const [selectedGuide, setSelectedGuide] = useState(null)

  const walletTypes = [
    {
      id: 'mobile',
      icon: Smartphone,
      title: 'Mobile Wallets',
      description: 'Convenient crypto wallets for your smartphone',
      pros: ['Easy to use', 'Portable', 'Good for small amounts', 'Quick transactions'],
      cons: ['Less secure than hardware', 'Phone can be lost/stolen', 'Vulnerable to malware'],
      recommendations: [
        { name: 'Coinbase Wallet', security: 'Good', ease: 'Excellent' },
        { name: 'Trust Wallet', security: 'Good', ease: 'Very Good' },
        { name: 'MetaMask Mobile', security: 'Good', ease: 'Good' }
      ],
      setupSteps: [
        'Download from official app store only',
        'Create new wallet and write down seed phrase',
        'Verify seed phrase backup',
        'Set up strong PIN/biometric lock',
        'Enable additional security features',
        'Start with small amounts for testing'
      ]
    },
    {
      id: 'desktop',
      icon: Monitor,
      title: 'Desktop Wallets',
      description: 'Software wallets installed on your computer',
      pros: ['More features than mobile', 'Larger screen for transactions', 'Good for regular use'],
      cons: ['Computer can be hacked', 'Not portable', 'Vulnerable to viruses'],
      recommendations: [
        { name: 'Electrum', security: 'Excellent', ease: 'Good' },
        { name: 'Exodus', security: 'Good', ease: 'Excellent' },
        { name: 'Atomic Wallet', security: 'Good', ease: 'Very Good' }
      ],
      setupSteps: [
        'Download only from official website',
        'Verify download authenticity',
        'Install and create new wallet',
        'Backup seed phrase securely',
        'Set strong password',
        'Enable all security features',
        'Test with small amounts first'
      ]
    },
    {
      id: 'hardware',
      icon: HardDrive,
      title: 'Hardware Wallets',
      description: 'Physical devices for maximum security',
      pros: ['Most secure option', 'Offline storage', 'Perfect for large amounts', 'Immune to computer viruses'],
      cons: ['Cost money ($50-200)', 'Can be lost/damaged', 'Learning curve', 'Less convenient'],
      recommendations: [
        { name: 'Ledger Nano S Plus', security: 'Excellent', ease: 'Good' },
        { name: 'Trezor Model T', security: 'Excellent', ease: 'Very Good' },
        { name: 'Coldcard', security: 'Excellent', ease: 'Advanced' }
      ],
      setupSteps: [
        'Buy only from official manufacturer',
        'Verify device authenticity',
        'Set up device with PIN',
        'Generate and backup seed phrase',
        'Install companion software',
        'Test recovery process',
        'Start using for large amounts'
      ]
    }
  ]

  const securityBestPractices = [
    {
      title: 'Seed Phrase Security',
      icon: Shield,
      practices: [
        'Write on paper or metal, never digital',
        'Store in multiple secure locations',
        'Never share with anyone',
        'Test recovery process',
        'Keep away from cameras and photos'
      ]
    },
    {
      title: 'Password Protection',
      icon: Shield,
      practices: [
        'Use strong, unique passwords',
        'Enable two-factor authentication',
        'Use password managers',
        'Regular password updates',
        'Avoid public WiFi for crypto'
      ]
    },
    {
      title: 'Transaction Safety',
      icon: Shield,
      practices: [
        'Double-check all addresses',
        'Start with small test transactions',
        'Verify on multiple devices',
        'Use address whitelisting',
        'Keep transaction records'
      ]
    }
  ]

  const handleGuideSelect = (guide) => {
    setSelectedGuide(guide)
  }

  if (selectedGuide) {
    const Icon = selectedGuide.icon
    return (
      <div className="min-h-screen py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setSelectedGuide(null)}
            className="text-white/70 hover:text-white transition-custom mb-6"
          >
            ← Back to Wallet Types
          </button>

          <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-8">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">{selectedGuide.title} Setup Guide</h1>
                <p className="text-white/70">{selectedGuide.description}</p>
              </div>
            </div>

            {/* Pros and Cons */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">✅ Advantages</h3>
                <ul className="space-y-2">
                  {selectedGuide.pros.map((pro, index) => (
                    <li key={index} className="text-white/80 flex items-start">
                      <span className="text-success mr-2">•</span>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">⚠️ Disadvantages</h3>
                <ul className="space-y-2">
                  {selectedGuide.cons.map((con, index) => (
                    <li key={index} className="text-white/80 flex items-start">
                      <span className="text-warning mr-2">•</span>
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Recommendations */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-white mb-4">Recommended Options</h3>
              <div className="space-y-3">
                {selectedGuide.recommendations.map((wallet, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-white">{wallet.name}</h4>
                      <div className="flex space-x-4 text-sm">
                        <span className="text-white/70">
                          Security: <span className="text-accent">{wallet.security}</span>
                        </span>
                        <span className="text-white/70">
                          Ease: <span className="text-success">{wallet.ease}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Setup Steps */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Step-by-Step Setup</h3>
              <div className="space-y-4">
                {selectedGuide.setupSteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-white/90">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20">
              <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
                <h4 className="font-medium text-white mb-2">💡 Pro Tip</h4>
                <p className="text-white/80 text-sm">
                  Always test your wallet setup with a small amount first. Make sure you can 
                  send, receive, and recover your wallet before storing significant amounts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-6">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Secure Wallet Setup Guide
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Learn how to safely set up and manage crypto wallets. Choose the right type 
            for your needs and follow our step-by-step security guides.
          </p>
        </div>

        {/* Wallet Types */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-white mb-8 text-center">
            Choose Your Wallet Type
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {walletTypes.map((wallet) => {
              const Icon = wallet.icon
              return (
                <div
                  key={wallet.id}
                  className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 hover:bg-white/15 transition-custom cursor-pointer group"
                  onClick={() => handleGuideSelect(wallet)}
                >
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{wallet.title}</h3>
                    <p className="text-white/70 text-sm">{wallet.description}</p>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div>
                      <h4 className="text-sm font-medium text-white mb-1">Best For:</h4>
                      <p className="text-xs text-white/60">
                        {wallet.pros.slice(0, 2).join(', ')}
                      </p>
                    </div>
                  </div>

                  <CTAButton 
                    variant="outline" 
                    className="w-full group-hover:bg-white/20"
                  >
                    Setup Guide
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </CTAButton>
                </div>
              )
            })}
          </div>
        </div>

        {/* Security Best Practices */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-white mb-8 text-center">
            Security Best Practices
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {securityBestPractices.map((section, index) => {
              const Icon = section.icon
              return (
                <div key={index} className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                    <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {section.practices.map((practice, practiceIndex) => (
                      <li key={practiceIndex} className="text-white/80 text-sm flex items-start">
                        <span className="text-accent mr-2">•</span>
                        {practice}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>

        {/* Warning Section */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-danger/20 to-warning/20 backdrop-blur-md rounded-2xl border border-white/20 p-8">
            <div className="flex items-start space-x-4">
              <Shield className="w-8 h-8 text-warning flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-white mb-3">⚠️ Critical Security Warning</h3>
                <div className="space-y-2 text-white/80">
                  <p>• <strong>Never share your seed phrase</strong> with anyone - not even "support" staff</p>
                  <p>• <strong>Only download wallets</strong> from official websites or app stores</p>
                  <p>• <strong>Always verify</strong> website URLs and app authenticity</p>
                  <p>• <strong>Start small</strong> - test with amounts you can afford to lose</p>
                  <p>• <strong>Keep backups secure</strong> - your seed phrase is your only way to recover funds</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Educational CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur-md rounded-2xl border border-white/20 p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Learn More?
            </h3>
            <p className="text-white/70 mb-6 max-w-2xl mx-auto">
              Wallet security is just the beginning. Explore our comprehensive crypto education 
              modules to become a confident crypto user.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton to="/learn">
                Explore Learning Modules
              </CTAButton>
              <CTAButton to="/scam-detector" variant="outline">
                Try Scam Detector
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WalletGuidePage