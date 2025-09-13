import React, { useState } from 'react'
import { Wallet, Smartphone, Monitor, Shield, Download, ExternalLink, ChevronRight, ChevronDown } from 'lucide-react'
import CTAButton from '../components/CTAButton'

export default function WalletGuidePage() {
  const [selectedWalletType, setSelectedWalletType] = useState('mobile')
  const [expandedGuide, setExpandedGuide] = useState(null)

  const walletTypes = [
    {
      id: 'mobile',
      name: 'Mobile Wallets',
      icon: Smartphone,
      description: 'Apps on your phone for everyday crypto use',
      pros: ['Easy to use', 'Convenient for payments', 'Good for beginners'],
      cons: ['Less secure than hardware', 'Phone can be lost/stolen'],
      recommended: 'For small amounts and daily transactions'
    },
    {
      id: 'desktop',
      name: 'Desktop Wallets',
      icon: Monitor,
      description: 'Software on your computer with more features',
      pros: ['More features than mobile', 'Better for trading', 'Larger screen'],
      cons: ['Computer viruses risk', 'Not as portable'],
      recommended: 'For medium amounts and regular use'
    },
    {
      id: 'hardware',
      name: 'Hardware Wallets',
      icon: Shield,
      description: 'Physical devices for maximum security',
      pros: ['Highest security', 'Offline storage', 'Immune to hacks'],
      cons: ['Cost money ($50-200)', 'Less convenient'],
      recommended: 'For large amounts and long-term storage'
    }
  ]

  const walletRecommendations = {
    mobile: [
      {
        name: 'Trust Wallet',
        description: 'User-friendly wallet supporting many cryptocurrencies',
        features: ['Multi-coin support', 'Built-in DEX', 'NFT support', 'Staking'],
        rating: 4.5,
        downloadLinks: {
          ios: 'https://apps.apple.com/app/trust-crypto-bitcoin-wallet/id1288339409',
          android: 'https://play.google.com/store/apps/details?id=com.wallet.crypto.trustapp'
        }
      },
      {
        name: 'MetaMask Mobile',
        description: 'Essential for Ethereum and DeFi applications',
        features: ['Ethereum ecosystem', 'DeFi integration', 'Browser extension sync', 'NFT viewing'],
        rating: 4.2,
        downloadLinks: {
          ios: 'https://apps.apple.com/app/metamask/id1438144202',
          android: 'https://play.google.com/store/apps/details?id=io.metamask'
        }
      }
    ],
    desktop: [
      {
        name: 'Exodus',
        description: 'Beautiful desktop wallet with built-in exchange',
        features: ['Multi-coin support', 'Built-in exchange', 'Portfolio tracking', 'Hardware wallet integration'],
        rating: 4.4,
        downloadLinks: {
          windows: 'https://www.exodus.com/download/',
          mac: 'https://www.exodus.com/download/',
          linux: 'https://www.exodus.com/download/'
        }
      },
      {
        name: 'Electrum',
        description: 'Lightweight Bitcoin wallet with advanced features',
        features: ['Bitcoin only', 'Lightning Network', 'Hardware wallet support', 'Multi-signature'],
        rating: 4.3,
        downloadLinks: {
          windows: 'https://electrum.org/#download',
          mac: 'https://electrum.org/#download',
          linux: 'https://electrum.org/#download'
        }
      }
    ],
    hardware: [
      {
        name: 'Ledger Nano S Plus',
        description: 'Popular hardware wallet with great security',
        features: ['5,500+ coins supported', 'Bluetooth connectivity', 'Ledger Live app', 'Secure chip'],
        rating: 4.6,
        price: '$79',
        buyLink: 'https://www.ledger.com/products/ledger-nano-s-plus'
      },
      {
        name: 'Trezor Model T',
        description: 'Open-source hardware wallet with touchscreen',
        features: ['1,600+ coins supported', 'Touchscreen interface', 'Open source', 'Advanced security'],
        rating: 4.5,
        price: '$219',
        buyLink: 'https://trezor.io/trezor-model-t'
      }
    ]
  }

  const setupGuides = {
    mobile: [
      {
        title: 'Download and Install',
        content: 'Download your chosen wallet app from the official App Store or Google Play. Never download from third-party sources.'
      },
      {
        title: 'Create New Wallet',
        content: 'Choose "Create New Wallet" (not import or restore). This generates a completely new set of private keys.'
      },
      {
        title: 'Write Down Seed Phrase',
        content: 'Your app will show 12-24 random words. Write these down on paper in the exact order shown. This is your backup - never take a photo or store digitally.'
      },
      {
        title: 'Verify Seed Phrase',
        content: 'The app will ask you to enter your seed phrase to confirm you wrote it down correctly. This is crucial for recovery.'
      },
      {
        title: 'Set Security Features',
        content: 'Enable biometric authentication (Face ID, fingerprint) and set a strong PIN. This adds extra protection to your daily use.'
      },
      {
        title: 'Test with Small Amount',
        content: 'Send a small amount ($5-10) to your new wallet to test it works. Practice sending it back to an exchange.'
      }
    ],
    desktop: [
      {
        title: 'Download from Official Site',
        content: 'Only download from the official website. Verify the download signature if possible to ensure it hasn\'t been tampered with.'
      },
      {
        title: 'Install and Launch',
        content: 'Install the software and launch it. Choose "Create New Wallet" when prompted with setup options.'
      },
      {
        title: 'Generate Seed Phrase',
        content: 'The software will generate a 12-24 word seed phrase. Write this down on paper and store it in a safe place.'
      },
      {
        title: 'Set Strong Password',
        content: 'Create a strong password for daily access to your wallet. This is different from your seed phrase and only protects this specific installation.'
      },
      {
        title: 'Enable Security Features',
        content: 'Turn on any additional security features like two-factor authentication or hardware wallet integration if available.'
      },
      {
        title: 'Backup Wallet File',
        content: 'Some wallets create a wallet file you should backup. Store this securely along with your seed phrase.'
      }
    ],
    hardware: [
      {
        title: 'Purchase from Official Source',
        content: 'Buy only from the manufacturer or authorized retailers. Check that the device is sealed and hasn\'t been tampered with.'
      },
      {
        title: 'Download Companion Software',
        content: 'Download the official companion app (Ledger Live, Trezor Suite) from the manufacturer\'s website.'
      },
      {
        title: 'Connect and Initialize',
        content: 'Connect your device to your computer and follow the setup wizard. Choose "Set up as new device" (not restore).'
      },
      {
        title: 'Generate Seed Phrase',
        content: 'Your device will generate a 12-24 word seed phrase on its screen. Write this down on the provided recovery sheet.'
      },
      {
        title: 'Verify Seed Phrase',
        content: 'The device will ask you to confirm your seed phrase by selecting words in random order. This ensures you wrote it down correctly.'
      },
      {
        title: 'Set PIN and Features',
        content: 'Set a PIN for device access and enable any additional security features like passphrase protection.'
      },
      {
        title: 'Install Cryptocurrency Apps',
        content: 'Use the companion software to install apps for the cryptocurrencies you want to store (Bitcoin, Ethereum, etc.).'
      },
      {
        title: 'Test with Small Amounts',
        content: 'Send small test amounts to verify everything is working correctly before transferring larger sums.'
      }
    ]
  }

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center mx-auto mb-4">
          <Wallet size={32} className="text-white" />
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Secure Wallet Setup Guide
        </h1>
        <p className="text-text-secondary body-large max-w-2xl mx-auto">
          Learn how to safely set up and manage your crypto wallets. 
          Follow our step-by-step guides to protect your digital assets.
        </p>
      </div>

      {/* Wallet Type Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {walletTypes.map((type) => {
          const Icon = type.icon
          return (
            <div
              key={type.id}
              className={`cursor-pointer border-2 rounded-xl p-6 transition-all ${
                selectedWalletType === type.id
                  ? 'border-primary bg-blue-50'
                  : 'border-gray-200 bg-surface hover:border-gray-300'
              }`}
              onClick={() => setSelectedWalletType(type.id)}
            >
              <Icon size={32} className={selectedWalletType === type.id ? 'text-primary' : 'text-text-secondary'} />
              <h3 className="text-lg font-semibold text-text-primary mt-3 mb-2">
                {type.name}
              </h3>
              <p className="text-text-secondary small mb-4">
                {type.description}
              </p>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-success mb-1">Pros:</div>
                  <ul className="text-xs text-text-secondary space-y-1">
                    {type.pros.map((pro, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-1.5 h-1.5 bg-success rounded-full mr-2" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <div className="text-sm font-medium text-warning mb-1">Cons:</div>
                  <ul className="text-xs text-text-secondary space-y-1">
                    {type.cons.map((con, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-1.5 h-1.5 bg-warning rounded-full mr-2" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t">
                  <div className="text-sm font-medium text-primary mb-1">Best for:</div>
                  <div className="text-xs text-text-secondary">{type.recommended}</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Wallet Recommendations */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-6">
          Recommended {walletTypes.find(t => t.id === selectedWalletType)?.name}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {walletRecommendations[selectedWalletType]?.map((wallet, index) => (
            <div key={index} className="bg-surface rounded-xl shadow-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-1">
                    {wallet.name}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full mr-1 ${
                            i < Math.floor(wallet.rating) ? 'bg-warning' : 'bg-gray-200'
                          }`}
                        />
                      ))}
                      <span className="text-sm text-text-secondary ml-1">
                        {wallet.rating}
                      </span>
                    </div>
                    {wallet.price && (
                      <span className="text-primary font-medium">{wallet.price}</span>
                    )}
                  </div>
                </div>
              </div>
              
              <p className="text-text-secondary small mb-4">
                {wallet.description}
              </p>
              
              <div className="mb-4">
                <div className="text-sm font-medium text-text-primary mb-2">Features:</div>
                <div className="grid grid-cols-2 gap-2">
                  {wallet.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-xs text-text-secondary">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                {wallet.downloadLinks && (
                  <div>
                    <div className="text-sm font-medium text-text-primary mb-2">Download:</div>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(wallet.downloadLinks).map(([platform, link]) => (
                        <a
                          key={platform}
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1 px-3 py-1 bg-gray-100 rounded-md text-xs hover:bg-gray-200 transition-colors"
                        >
                          <Download size={12} />
                          <span className="capitalize">{platform}</span>
                          <ExternalLink size={10} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                
                {wallet.buyLink && (
                  <a
                    href={wallet.buyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-primary hover:text-blue-600 text-sm font-medium"
                  >
                    <span>Buy Official</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Setup Guide */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-6">
          Step-by-Step Setup Guide
        </h2>
        
        <div className="bg-surface rounded-xl shadow-card p-6">
          <div className="space-y-4">
            {setupGuides[selectedWalletType]?.map((step, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg"
              >
                <button
                  className="w-full flex items-center justify-between p-4 text-left"
                  onClick={() => setExpandedGuide(expandedGuide === index ? null : index)}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-medium text-sm">
                      {index + 1}
                    </div>
                    <span className="font-medium text-text-primary">{step.title}</span>
                  </div>
                  {expandedGuide === index ? (
                    <ChevronDown size={20} className="text-text-secondary" />
                  ) : (
                    <ChevronRight size={20} className="text-text-secondary" />
                  )}
                </button>
                
                {expandedGuide === index && (
                  <div className="px-4 pb-4">
                    <div className="ml-11 text-text-secondary small leading-relaxed">
                      {step.content}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Security Best Practices */}
      <div className="bg-gradient-to-r from-danger to-warning rounded-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-6 text-center">🔒 Critical Security Rules</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">✅ Always Do:</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" />
                Write down your seed phrase on paper
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" />
                Store seed phrase in multiple safe locations
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" />
                Double-check addresses before sending
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" />
                Start with small test amounts
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" />
                Keep software updated
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">❌ Never Do:</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" />
                Screenshot or photograph your seed phrase
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" />
                Store seed phrase in email or cloud
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" />
                Enter seed phrase on websites
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" />
                Download wallets from unofficial sources
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0" />
                Share private keys with anyone
              </li>
            </ul>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <p className="text-lg font-medium">
            Remember: If you lose your seed phrase, your crypto is gone forever!
          </p>
        </div>
      </div>
    </div>
  )
}