import React, { useState } from 'react'
import { Wallet, Shield, Smartphone, Monitor, HardDrive, ArrowRight, CheckCircle, AlertTriangle, Star } from 'lucide-react'
import { motion } from 'framer-motion'

const WalletGuides = () => {
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [currentStep, setCurrentStep] = useState(0)

  const walletTypes = [
    {
      id: 'mobile',
      icon: Smartphone,
      title: 'Mobile Wallets',
      description: 'Convenient for daily use and payments',
      security: 'Medium',
      ease: 'Very Easy',
      cost: 'Free',
      examples: ['Trust Wallet', 'Coinbase Wallet', 'MetaMask Mobile']
    },
    {
      id: 'desktop',
      icon: Monitor,
      title: 'Desktop Wallets',
      description: 'Full control with advanced features',
      security: 'High',
      ease: 'Easy',
      cost: 'Free',
      examples: ['Exodus', 'Electrum', 'Atomic Wallet']
    },
    {
      id: 'hardware',
      icon: HardDrive,
      title: 'Hardware Wallets',
      description: 'Maximum security for serious holders',
      security: 'Very High',
      ease: 'Moderate',
      cost: '$50-200',
      examples: ['Ledger Nano', 'Trezor', 'KeepKey']
    }
  ]

  const walletGuides = {
    mobile: {
      title: 'Setting Up a Mobile Wallet',
      subtitle: 'Get started with crypto on your phone',
      steps: [
        {
          title: 'Choose Your Wallet App',
          content: `
**Popular Options:**

• **Trust Wallet** - User-friendly with built-in DApp browser
• **Coinbase Wallet** - Great for beginners, not the same as Coinbase exchange
• **MetaMask** - Most popular for Ethereum and DeFi

**What to Look For:**
- High ratings and reviews (4+ stars)
- Regular updates and active development
- Strong security features
- Support for your desired cryptocurrencies

**Download Safety:**
- Only download from official app stores
- Verify the developer name matches official website
- Check for millions of downloads and recent updates
          `,
          tips: [
            'Stick to well-known, established wallet apps',
            'Read recent reviews to check for any issues',
            'Verify the app developer matches the official website'
          ]
        },
        {
          title: 'Install and Create Your Wallet',
          content: `
**Installation Process:**

1. **Download the app** from Google Play or App Store
2. **Open the app** and select "Create New Wallet"
3. **Set a strong password** (12+ characters with mix of symbols)
4. **Enable biometric security** (fingerprint/face unlock)

**Important First Steps:**
- Read and understand the terms of service
- Note that the wallet company cannot recover your funds
- Understand that you are fully responsible for your crypto

**Security Setup:**
- Enable all available security features
- Set up auto-lock after a short time period
- Consider enabling transaction confirmation requirements
          `,
          tips: [
            'Use a unique password not used anywhere else',
            'Enable biometric unlock for convenience and security',
            'Take your time to understand the interface before funding'
          ]
        },
        {
          title: 'Secure Your Seed Phrase',
          content: `
**Understanding Seed Phrases:**

Your seed phrase is a list of 12-24 words that can recover your entire wallet. It's the most important part of wallet security.

**Critical Steps:**

1. **Write it down** - Use pen and paper, never digital storage
2. **Verify the order** - Words must be in exact sequence
3. **Double-check spelling** - One wrong letter makes it useless
4. **Store safely** - Multiple secure physical locations

**Storage Ideas:**
- Safe deposit box
- Home fireproof safe
- Give copies to trusted family members (in sealed envelopes)

**NEVER:**
- Take photos or screenshots
- Store in cloud services or email
- Share with anyone
- Enter it into any website or app (except recovery)
          `,
          tips: [
            'Treat your seed phrase like cash - if someone gets it, they can steal your crypto',
            'Consider using a metal backup for fire/water protection',
            'Test your backup by recovering a small test wallet'
          ]
        },
        {
          title: 'Fund Your Wallet',
          content: `
**Getting Your First Crypto:**

**Option 1: Buy Directly in Wallet**
- Many wallets have built-in purchasing
- Usually accepts credit/debit cards
- Higher fees but very convenient

**Option 2: Buy on Exchange, Transfer to Wallet**
- Lower fees for larger amounts
- Buy on Coinbase, Binance, etc.
- Transfer to your wallet address

**Making Your First Transfer:**

1. **Start small** - Send $10-20 first to test
2. **Copy your wallet address** - Use QR code or copy/paste
3. **Double-check the address** - One wrong character = lost money
4. **Send the test amount** first
5. **Confirm receipt** before sending larger amounts

**Network Fees:**
- Every transaction requires a network fee
- Fees vary by network congestion
- Bitcoin and Ethereum can have high fees during busy times
          `,
          tips: [
            'Always send a small test amount first',
            'Copy addresses carefully - never type them manually',
            'Understand that blockchain transactions are irreversible'
          ]
        },
        {
          title: 'Daily Security Practices',
          content: `
**Safe Usage Habits:**

**Before Every Transaction:**
- Double-check recipient address
- Verify the amount and network
- Check network fees are reasonable

**Regular Maintenance:**
- Keep your app updated
- Regularly check your balance
- Monitor for any unauthorized transactions

**Red Flags to Avoid:**
- Clicking links in emails claiming to be from your wallet
- Apps asking for your seed phrase
- "Too good to be true" investment opportunities
- Pressure to send crypto urgently

**Advanced Security:**
- Use a separate phone/device for large amounts
- Consider a hardware wallet for serious holdings
- Enable all notifications for transactions
- Regularly backup your wallet

**If Something Goes Wrong:**
- Never panic-send more crypto to "fix" an issue
- Contact official support through verified channels only
- Document everything with screenshots
- Be aware that crypto transactions cannot be reversed
          `,
          tips: [
            'When in doubt, take time to research and verify',
            'Trust your instincts - if something feels wrong, it probably is',
            'Remember: legitimate companies will never ask for your seed phrase'
          ]
        }
      ]
    },
    desktop: {
      title: 'Setting Up a Desktop Wallet',
      subtitle: 'Secure crypto management on your computer',
      steps: [
        {
          title: 'Choose Your Desktop Wallet',
          content: `
**Top Desktop Wallet Options:**

• **Exodus** - Beautiful interface, built-in exchange, supports 100+ coins
• **Electrum** - Bitcoin-focused, lightweight, advanced features
• **Atomic Wallet** - Multi-currency, built-in exchange, staking features

**Key Features to Consider:**
- Multi-currency support vs. specialized (Bitcoin-only)
- Built-in exchange capabilities
- Hardware wallet integration
- Open source vs. closed source
- Customer support quality

**System Requirements:**
- Check minimum OS requirements
- Ensure adequate storage space
- Verify your antivirus won't interfere
- Consider computer security best practices
          `,
          tips: [
            'Research wallet features that match your needs',
            'Check if the wallet supports hardware wallet integration',
            'Verify the wallet has active development and support'
          ]
        },
        {
          title: 'Download and Installation',
          content: `
**Safe Download Process:**

1. **Visit official website only** - Avoid search engine ads
2. **Verify download URL** - Look for HTTPS and exact domain
3. **Check file signatures** if available
4. **Scan with antivirus** before installation

**Installation Best Practices:**
- Close other applications during install
- Install with administrator privileges if required
- Choose installation directory carefully
- Don't skip reading installation prompts

**Initial Setup:**
- Create a strong master password
- Choose wallet creation vs. restoration
- Set up automatic security features
- Configure backup preferences

**Security Configuration:**
- Enable automatic locking
- Set up two-factor authentication if available
- Configure transaction confirmation requirements
- Review privacy settings
          `,
          tips: [
            'Only download from the official website to avoid malware',
            'Take time to configure security settings properly',
            'Consider creating a separate user account for crypto activities'
          ]
        },
        {
          title: 'Backup and Recovery Setup',
          content: `
**Creating Secure Backups:**

**Seed Phrase Backup:**
- Write down all words in correct order
- Use pen and paper, not computer
- Store in multiple secure locations
- Consider metal storage for durability

**Wallet File Backup:**
- Export wallet.dat or equivalent file
- Encrypt the backup file
- Store on offline media (USB drive)
- Test backup restoration on different device

**Additional Backup Options:**
- QR codes for seed phrases
- Encrypted cloud storage (if password is strong)
- Safe deposit box storage
- Trusted family member storage

**Recovery Testing:**
- Test seed phrase recovery on test wallet
- Verify backup file works on different computer
- Document the recovery process
- Ensure backups remain accessible over time

**Backup Security:**
- Never store seed phrase and password together
- Use different locations for different backups
- Update backups when wallet software changes
- Keep backup locations private and secure
          `,
          tips: [
            'Test your backups regularly to ensure they work',
            'Multiple backup methods provide redundancy',
            'Physical security is just as important as digital security'
          ]
        },
        {
          title: 'Advanced Security Features',
          content: `
**Enhanced Security Options:**

**Multi-Signature Wallets:**
- Require multiple signatures for transactions
- Good for shared funds or business use
- Reduces single point of failure risk
- More complex setup but better security

**Hardware Wallet Integration:**
- Connect Ledger or Trezor devices
- Private keys never touch computer
- Sign transactions on hardware device
- Best security for significant amounts

**Network Security:**
- Use trusted networks only
- Consider VPN for public WiFi
- Enable firewall exceptions carefully
- Monitor for unusual network activity

**Regular Security Maintenance:**
- Keep wallet software updated
- Update operating system regularly
- Run antivirus scans frequently
- Monitor wallet activity daily

**Advanced Features:**
- Custom transaction fees
- Coin control for UTXO management
- Batch transactions for efficiency
- Privacy features like coin mixing
          `,
          tips: [
            'Hardware wallets provide the best security for large amounts',
            'Regular software updates fix security vulnerabilities',
            'Advanced features require understanding before use'
          ]
        },
        {
          title: 'Daily Operations and Maintenance',
          content: `
**Safe Transaction Practices:**

**Before Sending Crypto:**
1. **Verify recipient address** multiple times
2. **Check network and fees** are reasonable
3. **Start with small test** transaction
4. **Confirm network type** (Bitcoin vs Bitcoin Cash, etc.)
5. **Review transaction details** carefully

**Regular Maintenance:**
- Check balance and transaction history weekly
- Update wallet software when prompted
- Monitor for any unauthorized access
- Backup after significant changes

**Performance Optimization:**
- Manage wallet size (Bitcoin UTXO consolidation)
- Clear transaction history if needed
- Optimize network fee settings
- Use wallet's built-in optimization tools

**Troubleshooting Common Issues:**
- Sync problems: Check network connection
- High fees: Wait for lower network congestion
- Missing transactions: Verify on blockchain explorer
- Slow performance: Consider wallet file repair

**Long-term Considerations:**
- Plan for wallet software discontinuation
- Consider migration to newer wallet types
- Maintain multiple wallet options
- Keep informed about wallet developments
          `,
          tips: [
            'Develop consistent security habits for all transactions',
            'Stay informed about wallet updates and security patches',
            'Have a plan for accessing your crypto long-term'
          ]
        }
      ]
    },
    hardware: {
      title: 'Setting Up a Hardware Wallet',
      subtitle: 'Maximum security for your crypto assets',
      steps: [
        {
          title: 'Choosing the Right Hardware Wallet',
          content: `
**Top Hardware Wallet Options:**

• **Ledger Nano S Plus** ($79) - Great starter option, supports 5,500+ coins
• **Ledger Nano X** ($149) - Bluetooth, mobile app, larger screen
• **Trezor Model One** ($69) - Open source, Bitcoin-focused, good reputation
• **Trezor Model T** ($219) - Touchscreen, advanced features, premium option

**Key Factors to Consider:**
- **Supported cryptocurrencies** - Ensure it supports your coins
- **Security features** - Secure element chip, PIN protection
- **Ease of use** - Screen size, button layout, setup complexity
- **Price point** - Balance features with budget
- **Company reputation** - Track record, customer support

**Where to Buy:**
- **Official manufacturer websites only**
- Authorized resellers (verify on official site)
- Never buy from eBay, Amazon third-party sellers
- Avoid pre-owned devices

**Red Flags:**
- Devices sold with "setup assistance"
- Pre-configured wallets
- Unusually low prices
- Non-official packaging
          `,
          tips: [
            'Only buy directly from manufacturer or authorized dealers',
            'Check device packaging for tampering before use',
            'Register your device for warranty and support'
          ]
        },
        {
          title: 'Unboxing and Initial Setup',
          content: `
**Unboxing Security Check:**

1. **Verify packaging** - Look for tamper-evident seals
2. **Check contents** - Ensure all components are included
3. **Inspect device** - Look for any physical damage or modifications
4. **Verify authenticity** - Check serial numbers if provided

**What's Typically Included:**
- Hardware wallet device
- USB cable
- Recovery seed cards
- User manual
- Authenticity stickers

**Initial Connection:**
1. **Download official software** from manufacturer website
2. **Connect device** to computer via USB
3. **Install device drivers** if prompted
4. **Launch wallet management software**

**First-Time Setup Process:**
- Choose device language and preferences
- Set up device PIN (4-8 digits)
- Generate new seed phrase (don't import existing)
- Confirm PIN and seed phrase setup
- Update device firmware if needed

**Firmware Updates:**
- Always update to latest firmware
- Only update through official software
- Never interrupt firmware update process
- Verify update authenticity
          `,
          tips: [
            'Take your time during setup - rushing leads to mistakes',
            'Always use the official manufacturer software',
            'Keep firmware updated for security patches'
          ]
        },
        {
          title: 'Seed Phrase Security Protocol',
          content: `
**Understanding Your Recovery Seed:**

Your 24-word recovery seed is the master key to all your cryptocurrency. If someone gets it, they control your funds. If you lose it, your funds are gone forever.

**Critical Setup Steps:**

1. **Generate seed offline** - Device creates seed internally
2. **Write down carefully** - Use provided recovery cards
3. **Verify each word** - Device will ask you to confirm random words
4. **Double-check spelling** - One wrong letter makes it useless

**Physical Storage Best Practices:**

**Primary Storage:**
- Metal backup plates (fire/water resistant)
- Bank safe deposit box
- Home fireproof safe
- Sealed envelopes in multiple locations

**Advanced Storage Options:**
- Split seed across multiple locations
- Use passphrase (25th word) for added security
- Encrypt seed with additional password
- Use multisig for institutional security

**What to NEVER Do:**
- Store digitally (photos, cloud, computer)
- Share with anyone
- Enter into websites or apps
- Store with your hardware wallet
- Use predictable hiding places

**Testing Your Backup:**
- Buy a second device to test recovery
- Use the device's built-in recovery check
- Practice the recovery process annually
- Ensure family members know the location
          `,
          tips: [
            'Treat your seed phrase like it\'s worth all your crypto (because it is)',
            'Physical security is more important than digital security',
            'Have a plan for accessing funds if something happens to you'
          ]
        },
        {
          title: 'Installing Wallet Apps and Adding Coins',
          content: `
**Wallet Management Software:**

**Ledger Users:**
- Use Ledger Live for most cryptocurrencies
- Some coins require third-party apps (Electrum for advanced Bitcoin)
- Enable developer mode for experimental apps

**Trezor Users:**
- Use Trezor Suite for primary interface
- Electrum integration for advanced Bitcoin features
- Third-party wallets for specific altcoins

**Adding Cryptocurrency Apps:**

1. **Connect and unlock** your hardware wallet
2. **Open wallet management software**
3. **Install apps** for desired cryptocurrencies
4. **Verify installation** on device screen
5. **Create accounts** for each cryptocurrency

**Account Management:**
- Each cryptocurrency gets its own account
- You can create multiple accounts per coin
- Accounts have unique receiving addresses
- Address formats vary by coin (Bitcoin: bc1, Ethereum: 0x)

**Receiving Your First Coins:**

1. **Select the correct cryptocurrency** in your wallet app
2. **Generate receiving address**
3. **Verify address on device screen** (critical security step)
4. **Copy address** or use QR code
5. **Send small test amount** first
6. **Confirm receipt** before larger transfers

**Address Verification:**
- Always verify addresses on device screen
- Never trust addresses shown only on computer
- Hardware wallet screen is the source of truth
- Malware can change addresses on computer screen
          `,
          tips: [
            'Always verify receiving addresses on the device screen',
            'Start with small amounts to test the process',
            'Keep your wallet management software updated'
          ]
        },
        {
          title: 'Advanced Security and Daily Use',
          content: `
**Advanced Security Features:**

**Passphrase Protection (25th Word):**
- Additional word not on recovery seed
- Creates hidden wallets
- Protects against physical seed theft
- Must be memorized or stored separately

**PIN and Anti-Tampering:**
- Change PIN regularly
- Enable PIN scrambling if available
- Device wipes after failed PIN attempts
- Physical buttons prevent keyloggers

**Transaction Security:**
- Always verify transaction details on device
- Check recipient address matches intended
- Confirm amounts and fees
- Sign only on hardware wallet, never on computer

**Daily Usage Best Practices:**

**For Regular Transactions:**
- Keep small amounts on hot wallet for convenience
- Use hardware wallet for larger amounts
- Plan transactions to minimize hardware wallet access
- Keep hardware wallet disconnected when not in use

**Storage and Physical Security:**
- Store in secure location when not in use
- Consider multiple devices for redundancy
- Use tamper-evident bags for storage
- Never leave unattended in public

**Maintenance and Longevity:**
- Clean device contacts occasionally
- Store in cool, dry place
- Test device functionality monthly
- Have backup hardware wallet for emergencies

**Estate Planning:**
- Document location of device and seed
- Create instructions for heirs
- Consider trusted third party for backup
- Review and update plan annually
          `,
          tips: [
            'Hardware wallets are for storage, not frequent trading',
            'Physical security of the device matters',
            'Plan for accessing funds in emergency situations'
          ]
        }
      ]
    }
  }

  const currentGuide = selectedWallet ? walletGuides[selectedWallet] : null

  if (selectedWallet && currentGuide) {
    const step = currentGuide.steps[currentStep]
    
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back Navigation */}
          <button
            onClick={() => setSelectedWallet(null)}
            className="flex items-center space-x-2 text-crypto-purple hover:text-crypto-blue mb-8 transition-colors"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
            <span>Back to Wallet Types</span>
          </button>

          {/* Guide Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">{currentGuide.title}</h1>
            <p className="text-lg text-white/70">{currentGuide.subtitle}</p>
          </div>

          {/* Progress Indicator */}
          <div className="glass-effect rounded-2xl p-6 mb-8">
            <div className="flex justify-between text-sm text-white/60 mb-2">
              <span>Step {currentStep + 1} of {currentGuide.steps.length}</span>
              <span>{Math.round(((currentStep + 1) / currentGuide.steps.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="crypto-gradient h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / currentGuide.steps.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Step Content */}
          <div className="glass-effect rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">{step.title}</h2>
            
            <div className="prose prose-invert max-w-none mb-8">
              {step.content.split('\n').map((line, index) => {
                if (line.startsWith('**') && line.endsWith('**') && line.length > 4) {
                  return <h3 key={index} className="text-xl font-semibold text-crypto-purple mb-3 mt-6">{line.slice(2, -2)}</h3>
                } else if (line.startsWith('• ')) {
                  return <li key={index} className="text-white/80 mb-2 ml-4">{line.slice(2)}</li>
                } else if (line.match(/^\d+\./)) {
                  return <li key={index} className="text-white/80 mb-2 ml-4">{line}</li>
                } else if (line.startsWith('- ')) {
                  return <li key={index} className="text-white/80 mb-2 ml-8">{line.slice(2)}</li>
                } else if (line.trim() === '') {
                  return <br key={index} />
                } else {
                  return <p key={index} className="text-white/80 mb-4 leading-relaxed">{line}</p>
                }
              })}
            </div>

            {/* Tips Section */}
            {step.tips && (
              <div className="bg-crypto-purple/10 border border-crypto-purple/20 rounded-xl p-6">
                <h4 className="flex items-center text-crypto-purple font-semibold mb-3">
                  <Star className="w-5 h-5 mr-2" />
                  Pro Tips
                </h4>
                <ul className="space-y-2">
                  {step.tips.map((tip, index) => (
                    <li key={index} className="flex items-start space-x-2 text-white/80">
                      <span className="text-crypto-purple mt-1">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl font-medium text-white/70 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              <span>Previous</span>
            </button>

            {currentStep < currentGuide.steps.length - 1 ? (
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                className="flex items-center space-x-2 crypto-gradient text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setSelectedWallet(null)}
                className="flex items-center space-x-2 crypto-gradient text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Complete Guide</span>
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 mx-auto crypto-gradient rounded-2xl flex items-center justify-center mb-6">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Secure Wallet</span> Setup Guides
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Learn to set up and secure your crypto wallets with step-by-step visual guides for maximum safety.
          </p>
        </div>

        {/* Wallet Type Comparison */}
        <div className="glass-effect rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Choose Your Wallet Type</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {walletTypes.map((wallet, index) => {
              const Icon = wallet.icon
              return (
                <motion.div
                  key={wallet.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-white/5 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer border border-white/10 hover:border-crypto-purple/30"
                  onClick={() => {
                    setSelectedWallet(wallet.id)
                    setCurrentStep(0)
                  }}
                >
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 mx-auto crypto-gradient rounded-2xl flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-crypto-purple transition-colors">
                      {wallet.title}
                    </h3>
                    <p className="text-white/70 leading-relaxed">{wallet.description}</p>
                  </div>

                  {/* Wallet Specs */}
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-white/60">Security:</span>
                      <span className={`font-medium ${
                        wallet.security === 'Very High' ? 'text-green-400' :
                        wallet.security === 'High' ? 'text-crypto-blue' :
                        'text-yellow-400'
                      }`}>{wallet.security}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Ease of Use:</span>
                      <span className="text-white font-medium">{wallet.ease}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Cost:</span>
                      <span className="text-crypto-gold font-medium">{wallet.cost}</span>
                    </div>
                  </div>

                  {/* Examples */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-white/80 mb-2">Popular Options:</h4>
                    <div className="flex flex-wrap gap-2">
                      {wallet.examples.slice(0, 2).map((example) => (
                        <span key={example} className="text-xs px-2 py-1 bg-crypto-purple/20 text-crypto-purple rounded">
                          {example}
                        </span>
                      ))}
                      {wallet.examples.length > 2 && (
                        <span className="text-xs px-2 py-1 bg-white/10 text-white/60 rounded">
                          +{wallet.examples.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* CTA */}
                  <button className="w-full flex items-center justify-center space-x-2 crypto-gradient text-white py-3 rounded-xl font-semibold group-hover:shadow-lg transition-all">
                    <span>Setup Guide</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Security Best Practices */}
        <div className="glass-effect rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Universal Security Principles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: 'Seed Phrase Security',
                description: 'Never share your recovery words with anyone. Write them down physically.',
                color: 'text-green-400'
              },
              {
                icon: AlertTriangle,
                title: 'Verify Everything',
                description: 'Always double-check addresses and amounts before sending transactions.',
                color: 'text-yellow-400'
              },
              {
                icon: Wallet,
                title: 'Start Small',
                description: 'Test with small amounts first. Practice makes perfect.',
                color: 'text-crypto-blue'
              },
              {
                icon: CheckCircle,
                title: 'Stay Updated',
                description: 'Keep your wallet software updated for the latest security patches.',
                color: 'text-crypto-purple'
              }
            ].map((principle, index) => {
              const Icon = principle.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className={`w-12 h-12 mx-auto rounded-xl bg-white/10 flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${principle.color}`} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{principle.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{principle.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="glass-effect rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Frequently Asked Questions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                question: "Which wallet type should I choose?",
                answer: "For beginners: Mobile wallet for small amounts. For serious investors: Hardware wallet for security."
              },
              {
                question: "What if I lose my seed phrase?",
                answer: "Your crypto is permanently lost. There's no recovery option. This is why secure storage is critical."
              },
              {
                question: "Can I use multiple wallets?",
                answer: "Yes! Many users have hot wallets for daily use and cold storage for long-term holdings."
              },
              {
                question: "How much does wallet security cost?",
                answer: "Mobile/desktop wallets are free. Hardware wallets cost $50-200 but provide maximum security."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-6">
                <h3 className="font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-white/80 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default WalletGuides