import React, { useState } from 'react'
import { ArrowLeft, CheckCircle, Clock, Users, Star, Play } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { motion } from 'framer-motion'

const LearningModule = () => {
  const { completedModules, markModuleComplete } = useUser()
  const [selectedModule, setSelectedModule] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Topics', count: 50 },
    { id: 'basics', name: 'Crypto Basics', count: 12 },
    { id: 'blockchain', name: 'Blockchain', count: 8 },
    { id: 'defi', name: 'DeFi', count: 10 },
    { id: 'nft', name: 'NFTs', count: 6 },
    { id: 'trading', name: 'Trading', count: 9 },
    { id: 'security', name: 'Security', count: 5 }
  ]

  const modules = [
    {
      id: 'crypto-101',
      category: 'basics',
      title: 'What is Cryptocurrency?',
      description: 'Learn the fundamentals of digital currencies and how they work.',
      content: `
# What is Cryptocurrency?

Think of cryptocurrency as **digital money** that exists only on the internet. Just like you have physical dollars or euros, cryptocurrencies are digital versions that you can't hold in your hand.

## The Simple Analogy

Imagine cryptocurrency like **digital gold**:
- Gold is valuable and limited in supply
- People trust it as a store of value
- You can trade it with others
- Cryptocurrency works similarly, but digitally

## Key Characteristics

### 1. Digital Only
- Exists only as computer code
- No physical coins or bills
- Stored in digital wallets

### 2. Decentralized
- Not controlled by banks or governments
- Managed by a network of computers worldwide
- No single point of failure

### 3. Secure
- Uses advanced mathematics (cryptography)
- Nearly impossible to counterfeit
- Every transaction is recorded permanently

## Popular Examples

- **Bitcoin (BTC)**: The first and most famous cryptocurrency
- **Ethereum (ETH)**: Enables smart contracts and applications
- **Stablecoins**: Cryptocurrencies tied to regular currency values

## Why Do People Use Crypto?

1. **Lower fees** for sending money internationally
2. **Faster transfers** than traditional banking
3. **Financial freedom** without relying on banks
4. **Investment potential** as the technology grows

Remember: Start small, learn continuously, and never invest more than you can afford to lose!
      `,
      duration: '5 min read',
      difficulty: 'Beginner',
      rating: 4.9,
      students: 15420
    },
    {
      id: 'blockchain-basics',
      category: 'blockchain',
      title: 'Understanding Blockchain',
      description: 'Demystify blockchain technology with simple explanations.',
      content: `
# Understanding Blockchain

Think of blockchain as a **digital ledger book** that everyone can see, but no one can cheat with.

## The Simple Analogy

Imagine a **classroom notebook** that:
- Everyone has an identical copy
- When someone writes in it, everyone's copy updates automatically
- If someone tries to cheat, everyone else's copy proves them wrong
- Once something is written, it can't be erased

That's essentially how blockchain works!

## How It Works

### 1. Blocks of Information
- Each "page" in our notebook is called a **block**
- Contains transaction information (who sent what to whom)
- Has a unique fingerprint called a **hash**

### 2. Chained Together
- Each block connects to the previous one
- Forms a **chain** of blocks (blockchain!)
- If you change one block, the chain breaks

### 3. Distributed Network
- Thousands of computers have copies
- They constantly check each other
- Majority consensus determines truth

## Why Blockchain Matters

### Security
- Extremely difficult to hack or manipulate
- Requires controlling majority of network
- Transparent and verifiable

### Trust
- No need to trust a central authority
- The math and network provide security
- Removes intermediaries

### Transparency
- All transactions are visible
- Anyone can verify the history
- Promotes accountability

## Real-World Applications

1. **Cryptocurrency**: Digital money transfers
2. **Supply Chain**: Track product origins
3. **Voting**: Secure, transparent elections
4. **Healthcare**: Secure patient records
5. **Real Estate**: Property ownership records

Blockchain isn't just about crypto—it's a revolutionary way to record and verify information!
      `,
      duration: '7 min read',
      difficulty: 'Beginner',
      rating: 4.8,
      students: 12340
    },
    {
      id: 'wallet-security',
      category: 'security',
      title: 'Crypto Wallet Security',
      description: 'Essential security practices to protect your digital assets.',
      content: `
# Crypto Wallet Security

Your crypto wallet is like a **digital bank account**—protecting it properly is crucial for keeping your money safe.

## Types of Wallets

### Hot Wallets (Connected to Internet)
- **Mobile apps**: Coinbase, Trust Wallet
- **Desktop software**: Exodus, Electrum
- **Web wallets**: MetaMask browser extension

**Pros**: Convenient for daily use
**Cons**: More vulnerable to hacking

### Cold Wallets (Offline Storage)
- **Hardware wallets**: Ledger, Trezor
- **Paper wallets**: Written private keys

**Pros**: Maximum security
**Cons**: Less convenient for frequent trading

## Essential Security Rules

### 1. Guard Your Seed Phrase
Your seed phrase is like the **master key** to your wallet:
- Usually 12-24 words
- Can recover your entire wallet
- **NEVER share it with anyone**
- Write it down physically (not digitally)
- Store copies in secure locations

### 2. Use Strong Passwords
- At least 12 characters long
- Mix of letters, numbers, symbols
- Unique for your crypto accounts
- Consider using a password manager

### 3. Enable Two-Factor Authentication (2FA)
- Adds extra security layer
- Use authenticator apps (not SMS)
- Required for accessing your account

### 4. Verify Everything
- **Double-check addresses** before sending
- One wrong character = lost money forever
- Use QR codes when possible
- Send small test amounts first

## Common Security Mistakes

### ❌ What NOT to Do:
1. **Don't share your seed phrase** with anyone
2. **Don't store it digitally** (photos, cloud, etc.)
3. **Don't click suspicious links** in emails/messages
4. **Don't use public WiFi** for crypto transactions
5. **Don't trust "too good to be true" offers**

### ✅ What TO Do:
1. **Use reputable wallet providers**
2. **Keep software updated**
3. **Start with small amounts**
4. **Research before investing**
5. **Have backup plans**

## Recovery Planning

### If You Lose Access:
1. **Seed phrase recovery**: Restore wallet with seed words
2. **Contact support**: For exchange-based wallets
3. **Check backup locations**: Where you stored recovery info

### Prevention:
- Multiple secure backup copies
- Family member awareness (without sharing keys)
- Regular access testing

## Hardware Wallet Recommendation

For serious crypto holders:
1. **Ledger Nano S Plus**: Great starter option
2. **Trezor Model T**: Advanced features
3. **Coldcard**: Bitcoin-focused security

Remember: In crypto, **you are your own bank**. With great power comes great responsibility!
      `,
      duration: '10 min read',
      difficulty: 'Beginner',
      rating: 4.9,
      students: 8750
    },
    {
      id: 'defi-intro',
      category: 'defi',
      title: 'Introduction to DeFi',
      description: 'Learn about Decentralized Finance and its opportunities.',
      content: `
# Introduction to DeFi (Decentralized Finance)

DeFi is like **traditional banking**, but without the banks! It's financial services built on blockchain technology.

## What is DeFi?

Think of DeFi as a **financial playground** where:
- No banks or middlemen required
- Code and smart contracts handle everything
- Available 24/7 worldwide
- Often offers better rates than traditional finance

## Traditional Finance vs DeFi

### Traditional Banking:
- **Opening hours**: 9 AM - 5 PM weekdays
- **Requirements**: Credit checks, documentation
- **Control**: Bank controls your money
- **Fees**: Various hidden fees
- **Access**: Limited by location/citizenship

### DeFi:
- **Always open**: 24/7/365 access
- **Requirements**: Just an internet connection
- **Control**: You control your money
- **Fees**: Transparent, often lower
- **Access**: Global, permissionless

## Popular DeFi Services

### 1. Lending & Borrowing
**What it is**: Lend your crypto to earn interest, or borrow against your holdings

**Real-world analogy**: Like a pawn shop, but automated
- Put up crypto as collateral
- Borrow other cryptocurrencies
- Pay interest on loans
- Earn interest on deposits

**Popular platforms**: Aave, Compound

### 2. Decentralized Exchanges (DEXs)
**What it is**: Trade cryptocurrencies without a central exchange

**Real-world analogy**: Like a farmer's market vs supermarket
- Direct peer-to-peer trading
- You keep control of your funds
- No account registration needed

**Popular platforms**: Uniswap, SushiSwap

### 3. Yield Farming
**What it is**: Earn rewards by providing liquidity to DeFi protocols

**Real-world analogy**: Like being a market maker
- Provide trading pairs to exchanges
- Earn fees from trades
- Get bonus reward tokens

### 4. Staking
**What it is**: Lock up crypto to support network operations and earn rewards

**Real-world analogy**: Like earning interest in a savings account
- Help secure the blockchain
- Earn regular rewards
- Usually involves locking funds for a period

## Benefits of DeFi

### 🌍 Global Access
- Anyone with internet can participate
- No geographical restrictions
- No discrimination based on background

### 🔓 Permissionless
- No applications or approvals needed
- Start using immediately
- No minimum balance requirements

### 🔍 Transparent
- All transactions visible on blockchain
- Code is open source and auditable
- No hidden terms or conditions

### 💰 Better Returns
- Often higher yields than traditional savings
- Direct peer-to-peer interactions
- Reduced intermediary costs

## Risks to Understand

### Smart Contract Risk
- Code bugs can lead to losses
- New protocols may have vulnerabilities
- Always research before investing

### Impermanent Loss
- Can occur when providing liquidity
- Value changes between token pairs
- More relevant for active traders

### High Volatility
- Crypto prices change rapidly
- Can amplify both gains and losses
- Only invest what you can afford to lose

## Getting Started Safely

### 1. Start Small
- Begin with amounts you can afford to lose
- Learn with minimal risk
- Gradually increase as you understand more

### 2. Research First
- Read about protocols before using
- Check security audits
- Understand the risks involved

### 3. Use Established Platforms
- Stick to well-known, audited protocols
- Avoid brand new, unproven projects
- Check community feedback and reviews

DeFi represents the future of finance—open, accessible, and innovative. Take your time to learn and always prioritize security!
      `,
      duration: '12 min read',
      difficulty: 'Intermediate',
      rating: 4.7,
      students: 6890
    }
  ]

  const filteredModules = selectedCategory === 'all' 
    ? modules 
    : modules.filter(module => module.category === selectedCategory)

  if (selectedModule) {
    const module = modules.find(m => m.id === selectedModule)
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => setSelectedModule(null)}
            className="flex items-center space-x-2 text-crypto-purple hover:text-crypto-blue mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Modules</span>
          </button>

          {/* Module Header */}
          <div className="glass-effect rounded-2xl p-8 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">{module.title}</h1>
                <p className="text-white/70">{module.description}</p>
              </div>
              
              <div className="mt-4 md:mt-0 flex flex-col items-end space-y-2">
                <div className="flex items-center space-x-4 text-sm text-white/70">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{module.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{module.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-crypto-gold" />
                    <span>{module.rating}</span>
                  </div>
                </div>
                
                <span className="px-3 py-1 bg-crypto-purple/20 text-crypto-purple rounded-full text-sm">
                  {module.difficulty}
                </span>
              </div>
            </div>

            {!completedModules.includes(module.id) && (
              <button
                onClick={() => markModuleComplete(module.id)}
                className="crypto-gradient text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Mark as Complete
              </button>
            )}
          </div>

          {/* Module Content */}
          <div className="glass-effect rounded-2xl p-8">
            <div className="prose prose-invert max-w-none">
              {module.content.split('\n').map((line, index) => {
                if (line.startsWith('# ')) {
                  return <h1 key={index} className="text-3xl font-bold text-white mb-6">{line.slice(2)}</h1>
                } else if (line.startsWith('## ')) {
                  return <h2 key={index} className="text-2xl font-semibold text-crypto-purple mb-4 mt-8">{line.slice(3)}</h2>
                } else if (line.startsWith('### ')) {
                  return <h3 key={index} className="text-xl font-semibold text-crypto-blue mb-3 mt-6">{line.slice(4)}</h3>
                } else if (line.trim() === '') {
                  return <br key={index} />
                } else if (line.startsWith('- ')) {
                  return <li key={index} className="text-white/80 mb-2">{line.slice(2)}</li>
                } else {
                  return <p key={index} className="text-white/80 mb-4 leading-relaxed">{line}</p>
                }
              })}
            </div>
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
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Learn Crypto</span> Your Way
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Master cryptocurrency through bite-sized, jargon-free lessons designed for real understanding.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${
                selectedCategory === category.id
                  ? 'crypto-gradient text-white shadow-crypto'
                  : 'glass-effect text-white/70 hover:text-white hover:bg-white/20'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-effect rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedModule(module.id)}
            >
              {/* Module Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-crypto-purple transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {module.description}
                  </p>
                </div>
                
                {completedModules.includes(module.id) && (
                  <CheckCircle className="w-6 h-6 text-success ml-3 flex-shrink-0" />
                )}
              </div>

              {/* Module Meta */}
              <div className="flex items-center justify-between text-sm text-white/60 mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{module.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-crypto-gold" />
                    <span>{module.rating}</span>
                  </div>
                </div>
                
                <span className="px-2 py-1 bg-crypto-purple/20 text-crypto-purple rounded text-xs">
                  {module.difficulty}
                </span>
              </div>

              {/* Action Button */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-sm text-white/60">
                  <Users className="w-4 h-4" />
                  <span>{module.students.toLocaleString()} students</span>
                </div>
                
                <div className="flex items-center space-x-2 text-crypto-purple group-hover:text-crypto-blue transition-colors">
                  <Play className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {completedModules.includes(module.id) ? 'Review' : 'Start'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Summary */}
        <div className="mt-12 text-center">
          <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-white mb-4">Your Learning Progress</h3>
            <div className="text-3xl font-bold text-crypto-purple mb-2">
              {completedModules.length} / {modules.length}
            </div>
            <p className="text-white/70">Modules Completed</p>
            
            <div className="w-full bg-white/20 rounded-full h-3 mt-6">
              <div 
                className="crypto-gradient h-3 rounded-full transition-all duration-500"
                style={{ width: `${(completedModules.length / modules.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LearningModule