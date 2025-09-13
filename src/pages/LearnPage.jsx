import React, { useState } from 'react'
import { Search, Filter, BookOpen, Clock, Star } from 'lucide-react'
import ArticleCard from '../components/ArticleCard'
import ProgressBar from '../components/ProgressBar'
import CTAButton from '../components/CTAButton'
import { useUser } from '../context/UserContext'

const LearnPage = () => {
  const { user, personalizedPath, learningProgress, markModuleComplete } = useUser()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [selectedModule, setSelectedModule] = useState(null)

  const allModules = [
    {
      id: 'crypto-basics',
      title: 'What is Cryptocurrency?',
      difficulty: 'beginner',
      estimatedTime: '5 min',
      description: 'Learn the fundamental concepts of digital currencies and how they work.',
      content: `
# What is Cryptocurrency?

Think of cryptocurrency as **digital money** that exists only on computers. Just like you have physical coins and bills, cryptocurrency is money that lives in the digital world.

## Key Concepts Made Simple

### 🏦 No Central Bank
Unlike regular money controlled by governments and banks, cryptocurrency is **decentralized**. Imagine a neighborhood where everyone keeps track of who owes what to whom, instead of having one person in charge.

### 🔐 Cryptography = Security
The "crypto" in cryptocurrency comes from cryptography - fancy math that keeps your digital money safe. It's like having an unbreakable digital safe.

### 💾 Digital Ledger
All cryptocurrency transactions are recorded in a digital ledger (like a record book) that everyone can see, but no one can cheat or fake.

## Why Do People Use Cryptocurrency?

- **Send money anywhere** in the world quickly
- **Lower fees** than traditional banks
- **Control your own money** without banks
- **Potential investment** opportunity

## Common Cryptocurrencies

- **Bitcoin (BTC)** - The first and most famous cryptocurrency
- **Ethereum (ETH)** - Platform for smart contracts and apps
- **Stablecoins** - Cryptocurrencies tied to stable assets like the US dollar

Remember: Cryptocurrency is still new and can be risky. Always learn before investing!
      `
    },
    {
      id: 'blockchain-explained',
      title: 'Blockchain Technology Simplified',
      difficulty: 'beginner',
      estimatedTime: '7 min',
      description: 'Understand the technology that powers cryptocurrencies in simple terms.',
      content: `
# Blockchain Technology Simplified

Imagine a **digital notebook** that's copied to thousands of computers around the world. Every time someone writes in it, all the copies update automatically. That's essentially how blockchain works!

## The Blockchain Analogy

Think of blockchain like a **chain of boxes** (blocks):
- Each box contains a list of transactions
- Once a box is full, it's sealed and linked to the previous box
- The chain grows longer as new boxes are added
- Everyone has a copy of the entire chain

## Key Features

### 🔒 Immutable (Can't be Changed)
Once information is written in a block and added to the chain, it's nearly impossible to change. It's like writing in permanent ink.

### 🌐 Decentralized
No single person or company controls the blockchain. It's maintained by a network of computers (called nodes) around the world.

### 👁️ Transparent
All transactions are visible to everyone, but personal information is protected through cryptography.

### 🔐 Secure
The cryptographic linking of blocks makes it extremely difficult to hack or manipulate.

## How Does It Work?

1. **Transaction Request**: Someone wants to send cryptocurrency
2. **Broadcasting**: The transaction is broadcast to the network
3. **Verification**: Network participants verify the transaction
4. **Block Creation**: Verified transactions are bundled into a block
5. **Consensus**: The network agrees on the new block
6. **Addition**: The block is added to the chain permanently

## Real-World Applications

Beyond cryptocurrency, blockchain can be used for:
- **Supply chain tracking** (knowing where your food comes from)
- **Digital identity** verification
- **Smart contracts** (automatic agreements)
- **Voting systems**

The blockchain is the foundation that makes cryptocurrency possible and trustworthy!
      `
    },
    {
      id: 'wallet-types',
      title: 'Types of Crypto Wallets',
      difficulty: 'beginner',
      estimatedTime: '6 min',
      description: 'Learn about different wallet types and how to choose the right one for you.',
      content: `
# Types of Crypto Wallets

A cryptocurrency wallet is like a **digital bank account** for your crypto. But unlike traditional bank accounts, YOU are responsible for keeping it safe.

## Hot Wallets vs Cold Wallets

### 🔥 Hot Wallets (Connected to Internet)
Think of these as your **everyday wallet** - convenient but more vulnerable.

**Mobile App Wallets**
- Apps on your phone (like Coinbase Wallet, Trust Wallet)
- ✅ Easy to use for daily transactions
- ❌ Vulnerable to phone theft or hacking

**Desktop Wallets**
- Software on your computer
- ✅ More control than mobile apps
- ❌ Computer viruses and malware risks

**Web Wallets**
- Accessed through web browsers
- ✅ Convenient from any device
- ❌ Dependent on internet connection and website security

### 🧊 Cold Wallets (Offline Storage)
Think of these as your **safe deposit box** - very secure but less convenient.

**Hardware Wallets**
- Physical devices like USB drives (Ledger, Trezor)
- ✅ Extremely secure for long-term storage
- ❌ Can be lost or damaged physically

**Paper Wallets**
- Private keys written or printed on paper
- ✅ Completely offline and free
- ❌ Paper can be lost, damaged, or stolen

## Custodial vs Non-Custodial

### 🏦 Custodial Wallets
- The company (like Coinbase) holds your private keys
- ✅ Company handles security for you
- ❌ You don't truly own your crypto ("Not your keys, not your coins")

### 🔑 Non-Custodial Wallets
- YOU control the private keys
- ✅ True ownership of your cryptocurrency
- ❌ YOU are responsible for security

## Which Wallet Should You Choose?

**For Beginners:**
- Start with a reputable custodial wallet from a major exchange
- Learn the basics before taking full control

**For Small Amounts:**
- Mobile hot wallets for daily use

**For Large Amounts:**
- Hardware cold wallets for long-term storage
- Follow the rule: "Never store more than you can afford to lose on hot wallets"

## Essential Security Tips

1. **Backup your seed phrase** (12-24 words that recover your wallet)
2. **Never share private keys** with anyone
3. **Use strong, unique passwords**
4. **Enable two-factor authentication**
5. **Keep software updated**

Remember: The more crypto you have, the more security you need!
      `
    },
    {
      id: 'buying-crypto',
      title: 'How to Buy Your First Crypto',
      difficulty: 'beginner',
      estimatedTime: '8 min',
      description: 'Step-by-step guide to safely purchasing your first cryptocurrency.',
      content: `
# How to Buy Your First Crypto

Ready to make your first crypto purchase? This guide will walk you through the process safely and simply.

## Step 1: Choose a Reputable Exchange

Think of a crypto exchange as a **digital marketplace** where you can buy and sell cryptocurrencies.

### Recommended Beginner-Friendly Exchanges:
- **Coinbase** - Most user-friendly for beginners
- **Kraken** - Good security and educational resources  
- **Gemini** - Strong regulatory compliance
- **Binance.US** - Large selection of cryptocurrencies

### What to Look For:
- ✅ Strong security track record
- ✅ Good customer support
- ✅ Easy-to-use interface
- ✅ Regulatory compliance
- ✅ Reasonable fees

## Step 2: Verify Your Identity

All legitimate exchanges require identity verification (KYC - Know Your Customer). You'll need:
- Government-issued ID (driver's license or passport)
- Proof of address (utility bill or bank statement)
- Sometimes a selfie for verification

**Why is this required?** It's the law! Exchanges must verify users to prevent money laundering and fraud.

## Step 3: Add a Payment Method

You can typically fund your account with:
- **Bank transfer** (lowest fees, slower)
- **Debit card** (higher fees, instant)
- **Credit card** (highest fees, not recommended)

💡 **Pro tip:** Bank transfers usually have the lowest fees but take 1-3 business days.

## Step 4: Start Small

For your first purchase:
- **Start with a small amount** you can afford to lose
- Consider starting with **$25-100**
- **Bitcoin or Ethereum** are good first choices (most stable major cryptos)

## Step 5: Make Your Purchase

1. Navigate to the "Buy" section
2. Select the cryptocurrency you want
3. Enter the amount (in dollars or crypto)
4. Review the fees and total cost
5. Confirm the purchase

## Step 6: Secure Your Investment

After purchasing:

### For Small Amounts:
- Leave it on the exchange initially
- Enable two-factor authentication
- Use a strong, unique password

### For Larger Amounts:
- Consider transferring to a personal wallet
- Hardware wallets for amounts over $1,000
- Always backup your wallet recovery phrases

## Understanding Fees

Exchanges charge fees for their services:
- **Trading fees**: 0.1% - 1% per transaction
- **Deposit fees**: Often free for bank transfers
- **Withdrawal fees**: Varies by cryptocurrency
- **Spread**: The difference between buy and sell prices

## Common Beginner Mistakes to Avoid

1. **Investing more than you can afford to lose**
2. **Not enabling security features**
3. **Falling for "get rich quick" schemes**
4. **Not researching before buying**
5. **Sharing account details with anyone**

## Dollar-Cost Averaging (DCA)

Instead of investing a large amount at once, consider:
- **Buying small amounts regularly** (weekly or monthly)
- **Reduces impact of price volatility**
- **Good strategy for beginners**

Remember: Cryptocurrency is volatile and risky. Only invest what you can afford to lose, and always do your own research!
      `
    },
    {
      id: 'security-best-practices',
      title: 'Crypto Security Best Practices',
      difficulty: 'beginner',
      estimatedTime: '10 min',
      description: 'Essential security measures to protect your cryptocurrency investments.',
      content: `
# Crypto Security Best Practices

In the crypto world, **you are your own bank**. This means you're responsible for keeping your money safe. Here's how to protect yourself like a pro.

## The Golden Rule

> **"Not your keys, not your crypto"**

If you don't control the private keys to your wallet, you don't truly own your cryptocurrency.

## Essential Security Measures

### 🔐 Strong Passwords and 2FA

**Password Requirements:**
- At least 12 characters long
- Mix of letters, numbers, and symbols
- Unique for each crypto service
- Use a password manager (like 1Password or Bitwarden)

**Two-Factor Authentication (2FA):**
- Use authenticator apps (Google Authenticator, Authy)
- Avoid SMS 2FA when possible (can be intercepted)
- Backup your 2FA codes safely

### 🔄 Backup Your Seed Phrases

Your **seed phrase** (12-24 words) is the master key to your wallet:

**Do:**
- Write it down on paper or metal
- Store in multiple secure locations
- Keep it private - never share it
- Consider a safe deposit box for large amounts

**Don't:**
- Store it digitally (screenshots, emails, cloud)
- Share it with anyone claiming to "help"
- Take photos of it

### 🎯 Recognize Common Scams

**Phishing Websites:**
- Always double-check URLs
- Bookmark legitimate exchange sites
- Look for HTTPS and security certificates

**Social Media Scams:**
- No legitimate company asks for your private keys
- "Send 1 BTC, get 2 BTC back" is ALWAYS a scam
- Fake celebrity crypto giveaways

**Tech Support Scams:**
- Real exchanges never call you asking for account details
- No one legitimate needs your seed phrase to "fix" issues

## Advanced Security Tips

### 🖥️ Secure Your Devices

**Computer Security:**
- Keep operating system updated
- Use antivirus software
- Don't use public WiFi for crypto transactions
- Consider a dedicated computer for crypto

**Mobile Security:**
- Download apps only from official stores
- Keep your phone's OS updated
- Use device lock screens
- Be cautious with app permissions

### 🏦 Wallet Security Strategy

**The 3-Wallet Approach:**

1. **Hot Wallet** (Mobile/Desktop)
   - Small amounts for daily use
   - Think "cash in your physical wallet"

2. **Warm Wallet** (Desktop)
   - Medium amounts for regular transactions
   - Think "checking account"

3. **Cold Wallet** (Hardware)
   - Large amounts for long-term storage
   - Think "savings account"

### 🕵️ Transaction Safety

**Before Sending Crypto:**
- Double-check the recipient address
- Start with a small test transaction
- Cryptocurrency transactions are irreversible!
- Use address whitelisting when available

**Address Verification:**
- Copy-paste addresses, never type them
- Check the first and last few characters
- Some malware can change copied addresses!

## Red Flags to Watch For

### 🚩 Too Good to Be True
- Guaranteed returns
- "Risk-free" investments
- Pressure to act quickly
- Unrealistic profit promises

### 🚩 Suspicious Communications
- Unsolicited messages about crypto
- Requests for private information
- Poor grammar and spelling
- Pressure to download software

### 🚩 Website Red Flags
- Slightly misspelled URLs
- Missing security certificates
- No contact information
- Aggressive pop-ups

## Emergency Response Plan

**If You Think You've Been Scammed:**
1. **Don't panic** - acting hastily can make things worse
2. **Document everything** - screenshots, URLs, communications
3. **Report to the exchange** if it involves their platform
4. **Report to authorities** - FBI's IC3, FTC
5. **Warn others** in crypto communities

**If Your Wallet is Compromised:**
1. **Immediately move funds** to a new, secure wallet
2. **Change all passwords** and enable new 2FA
3. **Check all connected accounts**
4. **Monitor for further suspicious activity**

## Security Checklist

Before investing more than $100 in crypto, ensure you have:
- [ ] Strong, unique passwords with a password manager
- [ ] Two-factor authentication enabled
- [ ] Seed phrases securely backed up offline
- [ ] Understanding of common scams
- [ ] A plan for different wallet types
- [ ] Updated and secure devices

Remember: **The crypto space has amazing opportunities, but security must come first. Take the time to protect yourself properly!**
      `
    },
    {
      id: 'bitcoin-ethereum',
      title: 'Bitcoin vs Ethereum',
      difficulty: 'intermediate',
      estimatedTime: '8 min',
      description: 'Compare the two largest cryptocurrencies and understand their differences.',
      content: `
# Bitcoin vs Ethereum: Understanding the Giants

Bitcoin and Ethereum are the two largest cryptocurrencies, but they serve very different purposes. Think of Bitcoin as **digital gold** and Ethereum as a **digital computer**.

## Bitcoin (BTC) - Digital Gold

### What is Bitcoin?
Bitcoin was the **first cryptocurrency**, created in 2009 by the mysterious Satoshi Nakamoto. It was designed to be a peer-to-peer digital currency.

### Key Features:
- **Fixed supply**: Only 21 million Bitcoin will ever exist
- **Store of value**: Often called "digital gold"
- **Decentralized money**: No central authority controls it
- **Proof of Work**: Uses mining to secure the network

### Bitcoin's Purpose:
- Alternative to traditional money
- Protection against inflation
- Cross-border payments
- Long-term wealth storage

### Advantages:
- ✅ Most established and trusted
- ✅ Limited supply creates scarcity
- ✅ Strong security track record
- ✅ Widely accepted

### Disadvantages:
- ❌ Slow transaction times (10 minutes)
- ❌ High energy consumption
- ❌ Limited functionality beyond payments

## Ethereum (ETH) - World Computer

### What is Ethereum?
Ethereum is a **programmable blockchain** launched in 2015 by Vitalik Buterin. It's not just a currency, but a platform for building applications.

### Key Features:
- **Smart contracts**: Self-executing agreements
- **Decentralized apps (dApps)**: Applications that run on the blockchain
- **Programmable money**: ETH can do more than just payments
- **Proof of Stake**: More energy-efficient consensus mechanism

### Ethereum's Purpose:
- Platform for decentralized finance (DeFi)
- NFT marketplace infrastructure
- Decentralized applications
- Smart contract execution

### Advantages:
- ✅ Highly versatile and programmable
- ✅ Large developer ecosystem
- ✅ Foundation for most DeFi projects
- ✅ Continuous innovation

### Disadvantages:
- ❌ More complex than Bitcoin
- ❌ Higher transaction fees during busy periods
- ❌ No fixed supply limit

## Side-by-Side Comparison

| Feature | Bitcoin | Ethereum |
|---------|---------|----------|
| **Launch Year** | 2009 | 2015 |
| **Creator** | Satoshi Nakamoto | Vitalik Buterin |
| **Primary Purpose** | Digital money | Smart contract platform |
| **Supply Limit** | 21 million | No fixed limit |
| **Transaction Time** | ~10 minutes | ~15 seconds |
| **Consensus** | Proof of Work | Proof of Stake |
| **Programming** | Limited | Highly programmable |
| **Energy Use** | High | Low (after 2022 upgrade) |

## Use Cases in Simple Terms

### Bitcoin Use Cases:
1. **Digital Savings Account** - Store value long-term
2. **International Transfers** - Send money across borders
3. **Inflation Hedge** - Protection against currency devaluation
4. **Digital Gold** - Scarce asset like precious metals

### Ethereum Use Cases:
1. **DeFi Lending** - Earn interest on your crypto
2. **NFT Trading** - Buy and sell digital collectibles
3. **Smart Contracts** - Automated agreements
4. **Decentralized Exchanges** - Trade without intermediaries

## Which Should You Choose?

### Consider Bitcoin If:
- You want simple, digital money
- You're looking for long-term value storage
- You prefer the most established cryptocurrency
- You want something easier to understand

### Consider Ethereum If:
- You're interested in DeFi and NFTs
- You want to use decentralized applications
- You're comfortable with more complexity
- You want exposure to blockchain innovation

### Why Not Both?
Many investors hold both Bitcoin and Ethereum because they serve different purposes:
- **Bitcoin**: Foundational store of value (40-60% of crypto portfolio)
- **Ethereum**: Innovation and utility exposure (20-40% of crypto portfolio)

## Market Performance and Volatility

Both cryptocurrencies are **highly volatile**:
- Prices can swing 20-50% in a single day
- Bitcoin tends to be slightly less volatile than Ethereum
- Both have shown strong long-term growth (with major ups and downs)
- Past performance doesn't guarantee future results

## The Bottom Line

- **Bitcoin** = Digital gold, store of value, simpler
- **Ethereum** = Digital computer, smart contracts, more complex

Both have important roles in the cryptocurrency ecosystem. Bitcoin pioneered digital money, while Ethereum enabled programmable money and decentralized applications.

**Remember**: Never invest more than you can afford to lose, and always do your own research before making investment decisions!
      `
    },
    {
      id: 'defi-basics',
      title: 'Decentralized Finance (DeFi) Basics',
      difficulty: 'intermediate',
      estimatedTime: '12 min',
      description: 'Introduction to DeFi: lending, borrowing, and earning with cryptocurrency.',
      content: `
# Decentralized Finance (DeFi) Basics

Imagine being able to **lend money, borrow funds, or trade assets** without involving banks, brokers, or other traditional financial institutions. That's the power of DeFi!

## What is DeFi?

**Decentralized Finance (DeFi)** recreates traditional financial services using blockchain technology and smart contracts, removing the need for central authorities.

### Traditional Finance vs DeFi

**Traditional Finance:**
- Banks control your money
- Limited business hours
- Geographic restrictions
- High fees and slow processing
- Requires credit checks and paperwork

**DeFi:**
- You control your money
- Available 24/7 globally
- No geographic restrictions
- Lower fees and fast processing
- No credit checks required (but you need collateral)

## Core DeFi Services

### 💰 Lending and Borrowing

**How it Works:**
- **Lenders** deposit cryptocurrency and earn interest
- **Borrowers** provide collateral and pay interest for loans
- Smart contracts automatically manage everything

**Popular Platforms:**
- Aave
- Compound
- MakerDAO

**Example:**
You deposit $1,000 worth of Ethereum and earn 5% annual interest. Someone else borrows against their crypto collateral and pays that interest.

### 🔄 Decentralized Exchanges (DEXs)

**What they are:**
Platforms where you can trade cryptocurrencies directly with other users, without a central exchange.

**How they differ from regular exchanges:**
- No account creation required
- You keep control of your funds
- Trade directly from your wallet
- No central authority can freeze your account

**Popular DEXs:**
- Uniswap
- SushiSwap  
- PancakeSwap

### 🏦 Yield Farming

**Simple Explanation:**
"Farming" means earning rewards by providing your cryptocurrency to DeFi protocols.

**How it Works:**
1. You provide liquidity (lend your crypto) to a protocol
2. The protocol uses your crypto to facilitate trades or loans
3. You earn fees and sometimes additional token rewards
4. Higher rewards usually mean higher risks

### 💧 Liquidity Pools

**Think of it like this:**
A liquidity pool is like a **community pot of money** that enables trading and lending.

**How You Participate:**
- Deposit equal amounts of two cryptocurrencies (e.g., ETH and USDC)
- Earn a share of trading fees from people who use the pool
- Risk: If prices change dramatically, you might lose money (impermanent loss)

## Key Benefits of DeFi

### ✅ Financial Inclusion
- Anyone with internet access can participate
- No need for traditional bank accounts
- Serve the "unbanked" globally

### ✅ Transparency
- All transactions are visible on the blockchain
- Smart contract code is often open-source
- No hidden fees or terms

### ✅ Composability
- DeFi protocols can work together like "financial Legos"
- Create complex financial strategies by combining protocols
- Innovation happens quickly

### ✅ Higher Yields
- Often offer better interest rates than traditional banks
- Multiple ways to earn passive income
- No geographic restrictions on opportunities

## Major Risks to Understand

### ⚠️ Smart Contract Risk
- Code bugs can cause loss of funds
- Smart contracts can be exploited by hackers
- No FDIC insurance like traditional banks

### ⚠️ Impermanent Loss
- Happens when you provide liquidity to trading pools
- If token prices change significantly, you may lose money
- More complex than simple holding

### ⚠️ High Volatility
- Cryptocurrency prices can be extremely volatile
- Your collateral value can change rapidly
- Could trigger liquidations in lending protocols

### ⚠️ Technical Complexity
- User interfaces can be confusing
- Easy to make expensive mistakes
- Requires understanding of multiple concepts

## Getting Started Safely

### 1. Education First
- Understand each protocol before using it
- Start with well-established platforms
- Read documentation and community discussions

### 2. Start Small
- Begin with amounts you can afford to lose completely
- Test with small transactions first
- Gradually increase exposure as you gain experience

### 3. Use Reputable Platforms
Look for:
- Long track records
- Security audits
- Large total value locked (TVL)
- Active communities

### 4. Security Best Practices
- Use hardware wallets for large amounts
- Double-check all transaction details
- Be aware of transaction fees (especially on Ethereum)
- Never share your private keys

## Common DeFi Terminology

- **TVL (Total Value Locked)**: How much money is in a protocol
- **APY (Annual Percentage Yield)**: How much you can earn per year
- **Liquidity**: How easily you can buy/sell without affecting price
- **Slippage**: Price difference between when you start and complete a trade
- **Gas Fees**: Transaction costs on the blockchain
- **Governance Tokens**: Tokens that let you vote on protocol decisions

## Popular DeFi Tokens

Many DeFi platforms have their own tokens:
- **UNI** (Uniswap): Governance token for the DEX
- **AAVE** (Aave): Governance token for lending protocol
- **COMP** (Compound): Governance and reward token
- **MKR** (MakerDAO): Governance token for DAI stablecoin

## The Future of DeFi

DeFi is still experimental but growing rapidly:
- More user-friendly interfaces being developed
- Integration with traditional finance increasing
- Regulatory clarity improving in many countries
- New financial products launching regularly

## Should You Try DeFi?

**Consider DeFi if you:**
- Understand the risks involved
- Are comfortable with technology
- Want to earn higher yields on your crypto
- Believe in decentralized finance's future

**Avoid DeFi if you:**
- Are new to cryptocurrency
- Can't afford to lose your investment
- Prefer simple, guaranteed returns
- Don't want to actively manage investments

**Remember**: DeFi can offer exciting opportunities, but it's still experimental and risky. Never invest more than you can afford to lose, and always do your own research!
      `
    }
  ]

  // Filter modules based on search and difficulty
  const filteredModules = allModules.filter(module => {
    const matchesSearch = module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDifficulty = selectedDifficulty === 'all' || module.difficulty === selectedDifficulty
    return matchesSearch && matchesDifficulty
  })

  // Calculate progress
  const completedModules = Object.keys(learningProgress).filter(
    moduleId => learningProgress[moduleId]?.completed
  )
  const progressPercentage = personalizedPath.length > 0 
    ? (completedModules.filter(id => personalizedPath.some(module => module.id === id)).length / personalizedPath.length) * 100
    : 0

  const handleModuleClick = (module) => {
    setSelectedModule(module)
  }

  const handleCompleteModule = () => {
    if (selectedModule) {
      markModuleComplete(selectedModule.id)
      setSelectedModule(null)
    }
  }

  if (selectedModule) {
    return (
      <div className="min-h-screen py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <button
              onClick={() => setSelectedModule(null)}
              className="text-white/70 hover:text-white transition-custom mb-4"
            >
              ← Back to Learning Modules
            </button>
            <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{selectedModule.title}</h1>
                  <div className="flex items-center space-x-4 text-sm text-white/70">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {selectedModule.estimatedTime}
                    </span>
                    <span className={`px-2 py-1 rounded-full ${
                      selectedModule.difficulty === 'beginner' ? 'bg-success/20 text-success' :
                      selectedModule.difficulty === 'intermediate' ? 'bg-warning/20 text-warning' :
                      'bg-danger/20 text-danger'
                    }`}>
                      {selectedModule.difficulty}
                    </span>
                  </div>
                </div>
                <CTAButton
                  onClick={handleCompleteModule}
                  disabled={learningProgress[selectedModule.id]?.completed}
                >
                  {learningProgress[selectedModule.id]?.completed ? 'Completed' : 'Mark Complete'}
                </CTAButton>
              </div>
              
              <div className="prose prose-invert max-w-none">
                <div 
                  className="text-white/90 leading-relaxed"
                  dangerouslySetInnerHTML={{ 
                    __html: selectedModule.content
                      .replace(/\n# /g, '\n<h1 class="text-2xl font-bold text-white mt-8 mb-4">')
                      .replace(/\n## /g, '\n<h2 class="text-xl font-semibold text-white mt-6 mb-3">')
                      .replace(/\n### /g, '\n<h3 class="text-lg font-medium text-white mt-4 mb-2">')
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
                      .replace(/\*(.*?)\*/g, '<em class="text-white/80">$1</em>')
                      .replace(/> \*\*(.*?)\*\*/g, '<blockquote class="border-l-4 border-accent pl-4 my-4 text-accent font-medium">"$1"</blockquote>')
                      .replace(/\n\n/g, '</p><p class="mb-4">')
                      .replace(/^\s*/, '<p class="mb-4">')
                      .replace(/\s*$/, '</p>')
                      .replace(/\n- /g, '\n<li class="mb-1">')
                      .replace(/(<li.*?>[\s\S]*?)(?=\n[^<])/g, '<ul class="list-disc pl-6 mb-4 space-y-1">$1</ul>')
                      .replace(/✅/g, '<span class="text-success">✅</span>')
                      .replace(/❌/g, '<span class="text-danger">❌</span>')
                      .replace(/⚠️/g, '<span class="text-warning">⚠️</span>')
                      .replace(/🔐|🔒|🔄|💰|🏦|👁️|🌐|💾|🔥|🧊|🎯|🖥️|🕵️|🚩/g, '<span class="text-lg">$&</span>')
                  }}
                />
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
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Learn Cryptocurrency
          </h1>
          <p className="text-xl text-white/70 mb-6">
            Master crypto concepts with jargon-free explanations and personalized learning paths.
          </p>

          {user && personalizedPath.length > 0 && (
            <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white">Your Learning Progress</h2>
                <div className="text-white/70">
                  {completedModules.filter(id => personalizedPath.some(module => module.id === id)).length} / {personalizedPath.length} completed
                </div>
              </div>
              <ProgressBar value={progressPercentage} className="mb-4" />
            </div>
          )}
        </div>

        {/* Personalized Path */}
        {user && personalizedPath.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <Star className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-semibold text-white">Your Personalized Learning Path</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {personalizedPath.map((module, index) => (
                <ArticleCard
                  key={module.id}
                  module={module}
                  variant="featured"
                  isCompleted={learningProgress[module.id]?.completed}
                  onClick={() => handleModuleClick(module)}
                  className="relative"
                />
              ))}
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
              <input
                type="text"
                placeholder="Search learning modules..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent backdrop-blur-md"
              />
            </div>
            <div className="relative">
              <Filter className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" />
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="pl-10 pr-8 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent backdrop-blur-md appearance-none"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>
        </div>

        {/* All Modules */}
        <div>
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <BookOpen className="w-6 h-6 mr-3" />
            All Learning Modules
          </h2>
          
          {filteredModules.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-white/50 mb-4">No modules found matching your search.</div>
              <CTAButton variant="outline" onClick={() => setSearchTerm('')}>
                Clear Search
              </CTAButton>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredModules.map((module) => (
                <ArticleCard
                  key={module.id}
                  module={module}
                  isCompleted={learningProgress[module.id]?.completed}
                  onClick={() => handleModuleClick(module)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Get Started CTA */}
        {!user && (
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-accent/20 to-primary/20 backdrop-blur-md rounded-2xl border border-white/20 p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to start your personalized learning journey?
              </h3>
              <p className="text-white/70 mb-6">
                Complete our quick onboarding to get a customized learning path based on your goals.
              </p>
              <CTAButton to="/onboarding" className="text-lg px-8 py-4">
                Get Started Free
              </CTAButton>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LearnPage