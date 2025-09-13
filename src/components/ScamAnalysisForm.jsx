import React, { useState } from 'react'
import { Search, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react'
import CTAButton from './CTAButton'

const ScamAnalysisForm = ({ onAnalyze, variant = 'url' }) => {
  const [input, setInput] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(null)

  const analyzeInput = async () => {
    if (!input.trim()) return

    setIsAnalyzing(true)
    setResult(null)

    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Rule-based scam detection
    const analysis = performScamAnalysis(input)
    setResult(analysis)
    setIsAnalyzing(false)

    if (onAnalyze) {
      onAnalyze({
        input,
        result: analysis,
        type: variant
      })
    }
  }

  const performScamAnalysis = (text) => {
    const redFlags = []
    const score = { risk: 0, safe: 0 }

    // URL-specific checks
    if (variant === 'url') {
      if (text.includes('bit.ly') || text.includes('tinyurl') || text.includes('t.co')) {
        redFlags.push('Shortened URL - could hide malicious destination')
        score.risk += 2
      }
      
      if (!/^https:\/\//.test(text)) {
        redFlags.push('Not using secure HTTPS connection')
        score.risk += 1
      }

      const suspiciousDomains = ['crypto-giveaway', 'elon-', 'tesla-crypto', 'bitcoin-generator', 'free-btc']
      if (suspiciousDomains.some(domain => text.toLowerCase().includes(domain))) {
        redFlags.push('Domain name contains common scam keywords')
        score.risk += 3
      }
    }

    // General text analysis
    const scamKeywords = [
      'guaranteed profit', 'double your crypto', 'risk-free', 'get rich quick',
      'limited time offer', 'act now', 'send me crypto', 'verify your wallet',
      'urgent action required', 'congratulations you won', 'free crypto',
      'investment opportunity', 'exclusive offer', 'crypto giveaway'
    ]

    const urgencyWords = ['urgent', 'immediate', 'expires', 'limited time', 'hurry', 'act fast']
    const profitPromises = ['guaranteed', 'profit', 'returns', 'double', 'triple', 'risk-free']

    scamKeywords.forEach(keyword => {
      if (text.toLowerCase().includes(keyword)) {
        redFlags.push(`Contains scam keyword: "${keyword}"`)
        score.risk += 2
      }
    })

    urgencyWords.forEach(word => {
      if (text.toLowerCase().includes(word)) {
        redFlags.push(`Uses urgency tactics: "${word}"`)
        score.risk += 1
      }
    })

    profitPromises.forEach(word => {
      if (text.toLowerCase().includes(word)) {
        redFlags.push(`Makes unrealistic profit promises: "${word}"`)
        score.risk += 2
      }
    })

    // Grammar and spelling check (simplified)
    const grammarIssues = text.match(/\s{2,}|\b\w+\s+\w+\s+\w+\b/g)
    if (grammarIssues && grammarIssues.length > 3) {
      redFlags.push('Poor grammar and spelling often indicate scams')
      score.risk += 1
    }

    // Calculate final assessment
    const totalRisk = score.risk
    let assessment = 'safe'
    let riskLevel = 'Low'
    let color = 'success'

    if (totalRisk >= 5) {
      assessment = 'high-risk'
      riskLevel = 'High'
      color = 'danger'
    } else if (totalRisk >= 3) {
      assessment = 'moderate-risk'
      riskLevel = 'Moderate'
      color = 'warning'
    }

    return {
      assessment,
      riskLevel,
      color,
      redFlags,
      score: totalRisk,
      recommendations: generateRecommendations(assessment, redFlags)
    }
  }

  const generateRecommendations = (assessment, redFlags) => {
    const recommendations = []

    if (assessment === 'high-risk') {
      recommendations.push('⚠️ DO NOT interact with this content')
      recommendations.push('🚫 Do not send any cryptocurrency or personal information')
      recommendations.push('📢 Report this as a potential scam')
    } else if (assessment === 'moderate-risk') {
      recommendations.push('🔍 Proceed with extreme caution')
      recommendations.push('🔐 Verify independently through official channels')
      recommendations.push('❌ Never share private keys or seed phrases')
    } else {
      recommendations.push('✅ Appears relatively safe, but always remain vigilant')
      recommendations.push('🔍 Continue to verify important information independently')
    }

    recommendations.push('🎓 Learn more about crypto security in our educational modules')
    
    return recommendations
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            {variant === 'url' ? 'Enter URL to analyze' : 'Enter text to analyze'}
          </label>
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={variant === 'url' ? 'https://example.com' : 'Paste message or description here...'}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent backdrop-blur-md"
              onKeyPress={(e) => e.key === 'Enter' && analyzeInput()}
            />
            {variant === 'url' && input && (
              <button
                onClick={() => window.open(input, '_blank')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white"
              >
                <ExternalLink className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <CTAButton
          onClick={analyzeInput}
          disabled={!input.trim() || isAnalyzing}
          className="w-full"
        >
          {isAnalyzing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Analyzing...
            </>
          ) : (
            <>
              <Search className="w-4 h-4 mr-2" />
              Analyze for Scams
            </>
          )}
        </CTAButton>
      </div>

      {result && (
        <div className="animate-slide-up">
          <div className={`p-6 rounded-xl border-2 ${
            result.color === 'danger' ? 'bg-danger/10 border-danger/30' :
            result.color === 'warning' ? 'bg-warning/10 border-warning/30' :
            'bg-success/10 border-success/30'
          } backdrop-blur-md`}>
            <div className="flex items-center space-x-3 mb-4">
              {result.color === 'danger' ? (
                <AlertTriangle className="w-6 h-6 text-danger" />
              ) : result.color === 'warning' ? (
                <AlertTriangle className="w-6 h-6 text-warning" />
              ) : (
                <CheckCircle className="w-6 h-6 text-success" />
              )}
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Risk Level: {result.riskLevel}
                </h3>
                <p className="text-sm text-white/70">
                  Risk Score: {result.score}/10
                </p>
              </div>
            </div>

            {result.redFlags.length > 0 && (
              <div className="mb-4">
                <h4 className="font-medium text-white mb-2">Red Flags Detected:</h4>
                <ul className="space-y-1">
                  {result.redFlags.map((flag, index) => (
                    <li key={index} className="text-sm text-white/80 flex items-start">
                      <span className="text-danger mr-2">•</span>
                      {flag}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h4 className="font-medium text-white mb-2">Recommendations:</h4>
              <ul className="space-y-1">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-white/80">
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ScamAnalysisForm