// Mock learning content data
export const learningModules = {
  'blockchain-basics': {
    id: 'blockchain-basics',
    title: 'What is Blockchain?',
    description: 'Understand blockchain technology using simple analogies',
    content: `
# What is Blockchain?

Think of blockchain as a **digital notebook** that's shared among many people, where:

## 🏦 Like a Bank Ledger, But Different

Imagine a bank ledger that records all transactions. A blockchain is similar, but instead of one bank keeping the ledger:
- **Thousands of computers** keep identical copies
- **No single authority** controls it
- **Everyone can verify** the records

## 📦 Blocks = Pages in the Notebook

Each "block" is like a page in our digital notebook:
- Contains multiple transactions
- Has a timestamp
- Links to the previous page
- Once written, it can't be erased

## ⛓️ The Chain = Connecting Pages

The "chain" part means:
- Each page references the previous one
- Like a numbered book where page 5 references page 4
- If someone tries to change page 3, page 4 won't match anymore
- This makes the system **tamper-proof**

## 🏠 Real-World Analogy: Property Records

Think of blockchain like **property ownership records**:
- Traditional system: Government office keeps records
- Blockchain system: Thousands of offices keep identical records
- To change ownership, majority of offices must agree
- Much harder to fake or lose records

## Why Does This Matter?

Blockchain enables:
- **Trust without intermediaries** (no need for banks)
- **Transparency** (anyone can verify transactions)
- **Security** (extremely hard to hack or manipulate)
- **Global access** (works across borders)

## Key Takeaway

Blockchain = A secure, shared, and transparent way to record information that no single party controls.
    `,
    estimatedTime: '5 min read',
    difficultyLevel: 'beginner',
    tags: ['blockchain', 'fundamentals', 'technology']
  },

  'cryptocurrency-basics': {
    id: 'cryptocurrency-basics',
    title: 'Cryptocurrency Fundamentals',
    description: 'Learn what cryptocurrency is and how it works',
    content: `
# Cryptocurrency Fundamentals

## 💰 What is Cryptocurrency?

Cryptocurrency is **digital money** that uses blockchain technology. Think of it as:
- **Digital coins** instead of physical coins
- **No central bank** issues them
- **Math and code** secure them instead of governments

## 🏛️ Traditional Money vs. Cryptocurrency

### Traditional Money (Fiat):
- Issued by governments (US Dollar, Euro)
- Stored in banks
- Controlled by central authorities
- Can be printed infinitely

### Cryptocurrency:
- Created by computer networks
- Stored in digital wallets
- Controlled by mathematical rules
- Usually has limited supply

## 🔑 Key Types of Cryptocurrency

### Bitcoin (BTC) - Digital Gold
- **First cryptocurrency** (created 2009)
- **Limited supply**: Only 21 million will ever exist
- **Purpose**: Store of value, like digital gold
- **Think of it as**: Rare digital collectible coins

### Ethereum (ETH) - Digital Platform
- **Programmable money**: Can run applications
- **Smart contracts**: Self-executing agreements
- **Think of it as**: Digital computer that also has money

### Stablecoins (USDT, USDC) - Digital Dollars
- **Pegged to real money**: 1 stablecoin = $1 USD
- **Less volatile**: Price stays stable
- **Think of it as**: Digital version of regular dollars

## 🎯 Why Do People Use Crypto?

### Investment
- Potential for value growth
- Portfolio diversification
- Hedge against inflation

### Technology
- Faster international transfers
- Lower fees than banks
- No intermediaries needed

### Innovation
- Participate in new financial systems
- Access to global markets
- Programmable money applications

## ⚠️ Important Considerations

### Volatility
- Prices can change dramatically
- Higher risk than traditional investments
- Never invest more than you can lose

### Learning Curve
- New technology requires education
- Many scams target beginners
- Take time to understand before investing

## 🎒 Getting Started Checklist

1. **Learn the basics** (you're doing this now!)
2. **Choose a reputable exchange** (Coinbase, Binance)
3. **Start small** (invest only what you can afford to lose)
4. **Set up secure storage** (learn about wallets)
5. **Stay informed** (follow trusted sources)

## Key Takeaway

Cryptocurrency is digital money that uses blockchain for security. Start with learning, then small investments, and always prioritize security.
    `,
    estimatedTime: '8 min read',
    difficultyLevel: 'beginner',
    tags: ['cryptocurrency', 'bitcoin', 'ethereum', 'basics']
  },

  'wallet-fundamentals': {
    id: 'wallet-fundamentals',
    title: 'Crypto Wallets Explained',
    description: 'Learn about different types of crypto wallets and how to use them safely',
    content: `
# Crypto Wallets Explained

## 👝 What is a Crypto Wallet?

A crypto wallet is like a **digital safe** for your cryptocurrency. But here's the twist:
- Your coins aren't actually "in" the wallet
- The wallet stores **keys** that prove you own coins on the blockchain
- Think of it as a **key holder** rather than a coin purse

## 🔐 Keys: Your Digital Ownership Proof

### Private Key
- **Secret password** that proves ownership
- Like the combination to your safe
- **Never share this** with anyone
- If lost, your crypto is gone forever

### Public Key/Address
- Like your **bank account number**
- Safe to share with others
- Used to receive cryptocurrency
- Generated from your private key

## 🏪 Types of Wallets

### 🔥 Hot Wallets (Connected to Internet)

**Mobile Wallets (Apps)**
- Examples: Trust Wallet, MetaMask Mobile
- ✅ Convenient for daily use
- ✅ Easy to send/receive crypto
- ❌ More vulnerable to hacks
- **Best for**: Small amounts, frequent transactions

**Desktop Wallets (Software)**
- Examples: Exodus, Electrum
- ✅ More features than mobile
- ✅ Better security than web wallets
- ❌ Computer viruses risk
- **Best for**: Medium amounts, regular use

**Web Wallets (Browser-based)**
- Examples: MetaMask, Coinbase Wallet
- ✅ Access from any computer
- ✅ Easy to use
- ❌ Dependent on internet
- **Best for**: DeFi interactions, small amounts

### ❄️ Cold Wallets (Offline Storage)

**Hardware Wallets (Physical Devices)**
- Examples: Ledger, Trezor
- ✅ Highest security
- ✅ Immune to online hacks
- ❌ Cost money ($50-200)
- ❌ Less convenient for frequent use
- **Best for**: Long-term storage, large amounts

**Paper Wallets (Written Down)**
- Keys written on paper
- ✅ Completely offline
- ✅ Free to create
- ❌ Can be lost/damaged
- ❌ Difficult to use
- **Best for**: Long-term storage (not recommended for beginners)

## 🛡️ Security Best Practices

### The Golden Rules
1. **Write down your seed phrase** (12-24 words that restore your wallet)
2. **Store it safely offline** (not on phone/computer)
3. **Never share private keys** or seed phrases
4. **Double-check addresses** before sending crypto
5. **Start with small amounts** when learning

### Seed Phrase Protection
Your seed phrase is like a **master key**:
- Usually 12-24 random words
- Can restore your wallet if device is lost
- Store in multiple safe places
- Never take photos or store digitally

## 🎯 Choosing Your First Wallet

### For Beginners (Small Amounts):
1. **Mobile wallet** like Trust Wallet
2. Easy setup and use
3. Good for learning
4. Keep amounts under $100

### For Serious Investors:
1. **Hardware wallet** like Ledger Nano S
2. Maximum security
3. Worth the investment
4. Store majority of funds here

### For DeFi Users:
1. **MetaMask** (browser extension)
2. Connects to DeFi applications
3. Essential for Ethereum ecosystem
4. Use with hardware wallet for security

## ⚠️ Common Mistakes to Avoid

- **Don't** screenshot your seed phrase
- **Don't** store seed phrase in email or cloud
- **Don't** enter seed phrase on random websites
- **Don't** send crypto to wrong address
- **Don't** ignore software updates

## 🚀 Getting Started Steps

1. **Download** a reputable wallet app
2. **Create** new wallet (don't import)
3. **Write down** seed phrase immediately
4. **Send** small test amount ($5-10)
5. **Practice** sending to yourself
6. **Upgrade** to hardware wallet when ready

## Key Takeaway

Your wallet is your responsibility. Choose the right type for your needs, secure your seed phrase, and always start with small amounts while learning.
    `,
    estimatedTime: '10 min read',
    difficultyLevel: 'beginner',
    tags: ['wallets', 'security', 'private keys', 'hardware wallet']
  },

  'defi-basics': {
    id: 'defi-basics',
    title: 'Introduction to DeFi',
    description: 'Understand Decentralized Finance and its applications',
    content: `
# Introduction to DeFi (Decentralized Finance)

## 🏦 What is DeFi?

DeFi stands for **Decentralized Finance** - imagine all the services your bank provides, but:
- **No bank building** needed
- **No bank employees** processing transactions
- **Smart contracts** (computer code) handle everything automatically
- **Anyone with internet** can access these services

## 🏛️ Traditional Finance vs. DeFi

### Traditional Finance:
- Need bank account and credit checks
- Banks control your money
- Limited hours (9-5, Monday-Friday)
- High fees for international transfers
- Weeks to approve loans

### DeFi:
- Just need internet and crypto wallet
- You control your money
- Available 24/7 globally
- Lower fees, faster transfers
- Instant loan approvals (if you have collateral)

## 🔧 Key DeFi Services

### 💱 Decentralized Exchanges (DEXs)
- **What it is**: Trade crypto without a company running the exchange
- **Examples**: Uniswap, SushiSwap
- **Like**: A farmer's market where people trade directly
- **Benefits**: No sign-up, you keep control of your coins

### 💰 Lending & Borrowing
- **What it is**: Lend your crypto to earn interest, or borrow against your crypto
- **Examples**: Aave, Compound
- **Like**: A pawn shop, but automated and global
- **Benefits**: Earn passive income or get loans instantly

### 🏦 Yield Farming
- **What it is**: Provide liquidity to earn rewards
- **Like**: Being a bank that earns fees from transactions
- **Benefits**: Higher returns than traditional savings
- **Risks**: Complex, potential for loss

### 🪙 Stablecoins
- **What it is**: Cryptocurrencies pegged to stable assets (like USD)
- **Examples**: USDC, DAI, USDT  
- **Like**: Digital dollars that work in DeFi
- **Benefits**: Crypto benefits without price volatility

## 🌟 Real-World Example: Earning Interest

### Traditional Way:
1. Open bank account (paperwork, credit check)
2. Deposit $1,000
3. Earn 0.1% annual interest = $1/year
4. Bank uses your money to make much more

### DeFi Way:
1. Buy stablecoins (USDC) with your $1,000
2. Deposit into DeFi lending protocol
3. Earn 3-8% annual interest = $30-80/year
4. You can withdraw anytime, 24/7

## ⚠️ Risks to Understand

### Smart Contract Risk
- Code can have bugs
- Hackers may exploit vulnerabilities
- **Mitigation**: Use established protocols, start small

### Impermanent Loss
- Complex concept affecting liquidity providers
- Can lose money even when helping the system
- **Mitigation**: Understand before participating

### Volatility Risk
- Crypto prices change rapidly
- Can affect your investments
- **Mitigation**: Use stablecoins for lower risk

### User Error
- Send to wrong address = money lost forever
- Forget passwords = lose access
- **Mitigation**: Practice with small amounts

## 🎯 Getting Started with DeFi

### Step 1: Learn the Basics
- Understand how wallets work
- Learn about gas fees
- Practice with small amounts

### Step 2: Set Up Tools
- Get MetaMask wallet
- Buy some ETH for gas fees
- Start with established platforms

### Step 3: Start Simple
- Try swapping tokens on Uniswap
- Lend stablecoins on Aave
- Avoid complex strategies initially

### Step 4: Gradually Explore
- Learn about different protocols
- Understand risks before investing more
- Never invest more than you can lose

## 🛡️ DeFi Safety Checklist

- ✅ **Use established protocols** (check TVL and history)
- ✅ **Start with small amounts** while learning
- ✅ **Understand gas fees** before transacting
- ✅ **Keep some ETH** for transaction fees
- ✅ **Research before investing** in new protocols
- ❌ **Don't** chase extremely high yields (often risky)
- ❌ **Don't** invest more than you can lose
- ❌ **Don't** ignore smart contract audits

## 🔮 The Future of DeFi

DeFi is building:
- **Global financial system** accessible to anyone
- **Programmable money** that can do more than just payments
- **Financial inclusion** for the unbanked worldwide
- **Innovation** in how we think about money and finance

## Key Takeaway

DeFi offers powerful financial tools but requires education and caution. Start small, learn continuously, and never risk more than you can afford to lose.
    `,
    estimatedTime: '12 min read',
    difficultyLevel: 'intermediate',
    tags: ['defi', 'decentralized finance', 'ethereum', 'smart contracts']
  },

  'nft-basics': {
    id: 'nft-basics',
    title: 'Understanding NFTs',
    description: 'Learn what NFTs are and how they work in simple terms',
    content: `
# Understanding NFTs (Non-Fungible Tokens)

## 🎨 What is an NFT?

NFT stands for **Non-Fungible Token**. Let's break this down:
- **Non-Fungible** = Unique, one-of-a-kind (like an original painting)
- **Token** = Digital certificate of ownership
- **Think of it as**: A digital certificate that proves you own something unique

## 🖼️ Physical vs. Digital Ownership

### Traditional Art:
- Buy original painting = You own the physical object
- Certificate of authenticity proves it's real
- Only one original exists

### Digital Art (NFTs):
- Buy NFT = You own the digital certificate
- Blockchain proves it's authentic
- Anyone can view, but only you own the "original"

## 🔗 How NFTs Work

### The Technology:
1. **Digital item** created (art, music, video, etc.)
2. **Minted as NFT** on blockchain (usually Ethereum)
3. **Unique ID** assigned that can't be duplicated
4. **Ownership recorded** publicly on blockchain
5. **Can be sold/traded** like physical collectibles

### What You Actually Own:
- **Certificate of ownership** (not copyright)
- **Bragging rights** to owning the "original"
- **Potential resale value** if others want it
- **Access to exclusive communities** (sometimes)

## 🎯 Types of NFTs

### 🎨 Digital Art
- **Examples**: Bored Ape Yacht Club, CryptoPunks
- **Purpose**: Collectibles, profile pictures, status symbols
- **Like**: Owning rare baseball cards

### 🎮 Gaming Items
- **Examples**: Weapon skins, character outfits, virtual land
- **Purpose**: Use in games, trade with other players
- **Like**: Owning rare items in video games that you can sell

### 🎵 Music & Media
- **Examples**: Songs, videos, concert tickets
- **Purpose**: Support artists, exclusive access
- **Like**: Owning limited edition vinyl records

### 📋 Utility NFTs
- **Examples**: Membership passes, event tickets, domain names
- **Purpose**: Access to services or communities
- **Like**: VIP membership cards

## 💰 Why Do People Buy NFTs?

### Investment Speculation
- Hope value increases over time
- Flip for profit (buy low, sell high)
- **Risk**: Very volatile, many lose value

### Social Status
- Show off rare/expensive NFTs as profile pictures
- Join exclusive communities
- **Like**: Wearing designer brands

### Supporting Artists
- Directly support digital creators
- Get unique art pieces
- **Like**: Buying art from local artists

### Utility & Access
- Membership to communities or services
- Early access to products/events
- **Like**: Season tickets with perks

## ⚠️ Important Realities About NFTs

### What You Don't Get:
- **Copyright ownership** (usually)
- **Exclusive viewing rights** (anyone can see/download)
- **Guaranteed investment returns**
- **Physical object** (unless specifically included)

### Common Misconceptions:
- ❌ "I own the image" → You own certificate, not copyright
- ❌ "Only I can view it" → Anyone can see/save the image
- ❌ "It's always valuable" → Most NFTs lose value over time
- ❌ "It's environment-friendly" → Some blockchains use lots of energy

## 🛒 How to Buy Your First NFT

### Step 1: Get Set Up
1. **Create wallet** (MetaMask recommended)
2. **Buy Ethereum** (most NFTs use ETH)
3. **Keep extra ETH** for gas fees

### Step 2: Choose Marketplace
- **OpenSea**: Largest marketplace, easiest for beginners
- **Rarible**: Community-owned platform
- **SuperRare**: Curated art platform
- **Foundation**: Invite-only, high-quality art

### Step 3: Research Before Buying
- **Check creator authenticity** (verified accounts)
- **Understand utility** (what does ownership provide?)
- **Set budget** (only spend what you can lose)
- **Consider gas fees** (can be $20-100+ per transaction)

### Step 4: Make Purchase
1. **Browse collections** or search for specific items
2. **Check price** and additional fees
3. **Buy now** or **place bid**
4. **Confirm transaction** in wallet
5. **Wait for confirmation** on blockchain

## 🚩 Red Flags & Scams

### Common Scams:
- **Copied artwork** from real artists
- **Fake collections** impersonating popular projects
- **Phishing links** stealing wallet access
- **Pump and dump** schemes

### How to Stay Safe:
- ✅ **Verify official accounts** (blue checkmarks)
- ✅ **Check contract addresses** against official sources
- ✅ **Research team** behind projects
- ✅ **Start small** while learning
- ❌ **Don't** click suspicious links
- ❌ **Don't** share private keys/seed phrases

## 🎨 Creating Your Own NFTs

### Prerequisites:
- Digital artwork (image, video, music, etc.)
- Crypto wallet with ETH for minting fees
- Choose marketplace for listing

### Steps:
1. **Create digital content**
2. **Upload to marketplace**
3. **Add metadata** (title, description, properties)
4. **Set price** or auction parameters
5. **Pay minting fee** (creates NFT on blockchain)
6. **List for sale**

## 🔮 Future of NFTs

Beyond profile pictures, NFTs may enable:
- **Digital identity** and credentials
- **Virtual world** asset ownership
- **Music royalties** and rights management
- **Event ticketing** and access control
- **Gaming economies** with true ownership

## Key Takeaway

NFTs are digital certificates of ownership for unique items. They're experimental technology with both exciting potential and significant risks. Understand what you're buying and never invest more than you can afford to lose.
    `,
    estimatedTime: '10 min read',
    difficultyLevel: 'intermediate',
    tags: ['nfts', 'digital art', 'blockchain', 'collectibles']
  },

  'investment-strategies': {
    id: 'investment-strategies',
    title: 'Crypto Investment Strategies',
    description: 'Learn different approaches to investing in cryptocurrency',
    content: `
# Crypto Investment Strategies

## 💡 Before We Start: Golden Rules

1. **Never invest more than you can afford to lose**
2. **Do your own research (DYOR)**
3. **Diversify your investments**
4. **Understand the technology behind what you're buying**
5. **Have a long-term perspective**

## 🎯 Investment Approaches

### 💎 HODL (Hold On for Dear Life)
**Strategy**: Buy and hold for years, regardless of price swings

**How it works**:
- Buy quality cryptocurrencies
- Ignore daily price movements
- Hold for 4+ years (full market cycles)
- Don't try to time the market

**Best for**:
- Beginners who want simple strategy
- Long-term believers in crypto
- People who get emotional with price swings

**Pros**: ✅ Simple, historically effective, less stress
**Cons**: ❌ Requires patience, misses short-term opportunities

### 📈 Dollar-Cost Averaging (DCA)
**Strategy**: Buy fixed amount regularly, regardless of price

**Example**:
- Invest $100 every month in Bitcoin
- When price is high, you buy less
- When price is low, you buy more
- Averages out your purchase price over time

**Best for**:
- Regular income earners
- Risk-averse investors
- Building positions gradually

**Pros**: ✅ Reduces timing risk, builds discipline, manages volatility
**Cons**: ❌ May miss big opportunities, requires consistent income

### 🎢 Swing Trading
**Strategy**: Hold for weeks/months, trading on medium-term trends

**How it works**:
- Technical analysis to identify trends
- Buy during dips, sell during peaks
- Hold positions for weeks to months
- Requires market knowledge

**Best for**:
- Experienced traders
- Those who can dedicate time to analysis
- Risk-tolerant investors

**Pros**: ✅ Can outperform HODL, more active engagement
**Cons**: ❌ Requires skill, time-intensive, higher risk

### ⚡ Day Trading
**Strategy**: Buy and sell within same day for quick profits

**Reality Check**:
- 80-90% of day traders lose money
- Requires significant time and skill
- High stress and emotional toll
- Not recommended for beginners

**Better Alternative**: Focus on learning and long-term strategies first

## 🏗️ Building a Crypto Portfolio

### 🥧 Portfolio Allocation Examples

**Conservative Portfolio (Lower Risk)**:
- 50% Bitcoin (BTC)
- 30% Ethereum (ETH)
- 15% Large-cap altcoins (top 10 coins)
- 5% Stablecoins for opportunities

**Moderate Portfolio (Medium Risk)**:
- 40% Bitcoin (BTC)
- 25% Ethereum (ETH)
- 25% Mid-cap altcoins (rank 10-50)
- 10% Small-cap altcoins (rank 50+)

**Aggressive Portfolio (Higher Risk)**:
- 30% Bitcoin (BTC)
- 20% Ethereum (ETH)
- 30% Mid-cap altcoins
- 20% Small-cap/new projects

### 📊 Research Framework

**Fundamental Analysis Questions**:
- What problem does this solve?
- Who's the team behind it?
- How big is the potential market?
- What's the competition like?
- Is there real adoption/usage?

**Technical Factors**:
- Market cap and ranking
- Trading volume
- Price history and volatility
- Tokenomics (supply, inflation, etc.)

## ⏰ Market Cycles & Timing

### 🔄 Understanding Crypto Cycles
Crypto markets move in roughly 4-year cycles:

**Accumulation Phase** (Bear Market):
- Prices low, sentiment negative
- Best time to buy quality projects
- Mainstream attention minimal

**Growth Phase** (Bull Market):
- Prices rising, optimism growing
- Good time to hold positions
- Increasing mainstream adoption

**Euphoria Phase** (Market Top):
- Extreme optimism, everyone buying
- Time to consider taking profits
- "This time is different" mentality

**Distribution Phase** (Market Decline):
- Prices falling, panic selling
- Weak hands sell, strong hands accumulate
- Cycle repeats

### 📅 Timing Strategies

**Market Cycle DCA**:
- Increase buying during bear markets
- Reduce buying during bull markets
- Take some profits near cycle tops

**Rebalancing**:
- Set target allocations (e.g., 50% BTC, 30% ETH)
- Rebalance quarterly or when allocations drift 10%+
- Forces you to sell high, buy low

## 💰 Risk Management

### 🛡️ Position Sizing
- Never put more than 5-10% in single altcoin
- Bitcoin and Ethereum can be larger positions
- Start small while learning

### 📈 Taking Profits
**Scaling Out Strategy**:
- Take 25% profits at 2x return
- Take 25% profits at 5x return
- Take 25% profits at 10x return
- Let 25% ride for maximum upside

### 🚨 Stop Losses
**Trailing Stop Strategy**:
- Set stop loss 20-30% below recent high
- Adjust upward as price rises
- Protects profits while allowing growth

## 🧠 Psychology & Emotions

### 😰 Common Emotional Mistakes
- **FOMO**: Buying at tops due to fear of missing out
- **Panic Selling**: Selling at bottoms due to fear
- **Overconfidence**: Taking excessive risks after wins
- **Confirmation Bias**: Only seeking information that confirms beliefs

### 🧘 Emotional Management
- **Set rules before investing** and stick to them
- **Use dollar-cost averaging** to reduce timing pressure
- **Don't check prices constantly** (once a day max)
- **Have life outside crypto** - maintain perspective
- **Accept that you'll make mistakes** - learn from them

## 📚 Continuing Education

### 🔍 Research Resources
- **CoinGecko/CoinMarketCap**: Price and market data
- **Messari**: Professional crypto research
- **Glassnode**: On-chain analytics
- **DeFiPulse**: DeFi protocol data

### 📖 Learning Resources
- **Coin Bureau**: Educational YouTube channel
- **Bankless**: DeFi and Ethereum content
- **The Pomp Podcast**: Bitcoin-focused interviews
- **Unchained**: Crypto journalism

### 👥 Community
- **Reddit**: r/cryptocurrency, r/bitcoin, r/ethereum
- **Twitter**: Follow respected analysts and developers
- **Discord**: Join project communities
- **Local Meetups**: Network with other investors

## ✅ Action Plan for Beginners

### Week 1-2: Foundation
1. Learn basic concepts (blockchain, wallets, exchanges)
2. Set up accounts on reputable exchange
3. Buy small amount of Bitcoin/Ethereum ($50-100)
4. Practice sending to personal wallet

### Month 1: Building Knowledge
1. Research top 10 cryptocurrencies
2. Understand different sectors (DeFi, NFTs, Gaming)
3. Start following trusted educational sources
4. Begin regular DCA with small amounts

### Month 2-3: Expanding
1. Diversify into 2-3 additional projects
2. Learn about DeFi basics
3. Increase position sizes gradually
4. Develop personal investment thesis

### Month 4+: Optimization
1. Refine portfolio allocation
2. Implement more advanced strategies
3. Consider yield-generating opportunities
4. Share knowledge with others

## Key Takeaway

Successful crypto investing requires patience, discipline, and continuous learning. Start with simple strategies like DCA and HODL, gradually building knowledge and position sizes. The key is to stay in the game long-term while managing risks appropriately.
    `,
    estimatedTime: '15 min read',
    difficultyLevel: 'intermediate',
    tags: ['investing', 'strategies', 'portfolio', 'risk management']
  }
}

// Helper function to get module by ID
export function getModuleById(id) {
  return learningModules[id] || null
}

// Helper function to get all modules as array
export function getAllModules() {
  return Object.values(learningModules)
}

// Helper function to get modules by difficulty
export function getModulesByDifficulty(difficulty) {
  return Object.values(learningModules).filter(module => module.difficultyLevel === difficulty)
}

// Helper function to search modules
export function searchModules(query) {
  const searchTerm = query.toLowerCase()
  return Object.values(learningModules).filter(module => 
    module.title.toLowerCase().includes(searchTerm) ||
    module.description.toLowerCase().includes(searchTerm) ||
    module.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  )
}