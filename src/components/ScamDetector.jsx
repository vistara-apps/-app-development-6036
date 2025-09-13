import React, { useState } from 'react'
import { Shield, AlertTriangle, CheckCircle, ExternalLink, Copy, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

const ScamDetector = () => {
  const [inputText, setInputText] = useState('')
  const [analysisResult, setAnalysisResult] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisType, setAnalysisType] = useState('url')

  const scamIndicators = {
    high: [
      'Guaranteed returns',
      'Get rich quick',
      'Limited time offer',
      'Act now',
      'Suspicious domain',
      'Typos in URL',
      'No contact information',
      'Unrealistic promises'
    ],
    medium: [
      'Pressure to invest',
      'Celebrity endorsements',
      'Social media only presence',
      'Vague technical details',
      'New domain registration'
    ],
    low: [
      'Generic website design',
      'Poor grammar',
      'No regulatory information',
      'Anonymous team'
    ]
  }

  const analyzeForScams = (text) => {
    const redFlags = []
    const warnings = []
    const minorConcerns = []
    
    const lowerText = text.toLowerCase()
    
    // High-risk indicators
    const highRiskPatterns = [
      /guaranteed.{0,20}(profit|return|money)/,
      /get.{0,10}rich.{0,10}quick/,
      /(double|triple).{0,10}(your|investment)/,
      /no.{0,10}risk/,
      /limited.{0,10}time/,
      /act.{0,10}now/,
      /urgent/,
      /exclusive.{0,10}offer/
    ]
    
    // Medium-risk indicators
    const mediumRiskPatterns = [
      /celebrity.{0,20}(endorses|recommends)/,
      /as.{0,10}seen.{0,10}on.{0,10}tv/,
      /invest.{0,10}now/,
      /don.t.{0,10}miss.{0,10}out/,
      /secret.{0,10}method/
    ]
    
    // URL-specific checks
    const urlPattern = /https?:\/\/[^\s]+/gi
    const urls = text.match(urlPattern) || []
    
    urls.forEach(url => {
      // Check for suspicious domains
      if (url.includes('bit.ly') || url.includes('tinyurl') || url.includes('t.co')) {
        warnings.push('Shortened URL detected - exercise caution')
      }
      
      // Check for typos in common crypto sites
      const suspiciousDomains = ['coinbse', 'binace', 'kucoin', 'uniswp']
      suspiciousDomains.forEach(domain => {
        if (url.toLowerCase().includes(domain)) {
          redFlags.push(`Suspicious domain that mimics legitimate site: ${domain}`)
        }
      })
    })
    
    // Check for high-risk patterns
    highRiskPatterns.forEach(pattern => {
      if (pattern.test(lowerText)) {
        redFlags.push(`High-risk language detected: "${pattern.source}"`)
      }
    })
    
    // Check for medium-risk patterns
    mediumRiskPatterns.forEach(pattern => {
      if (pattern.test(lowerText)) {
        warnings.push(`Potentially concerning language: "${pattern.source}"`)
      }
    })
    
    // Check for common scam keywords
    const scamKeywords = ['pump', 'dump', 'rug pull', 'honeypot', 'ponzi']
    scamKeywords.forEach(keyword => {
      if (lowerText.includes(keyword)) {
        redFlags.push(`Scam-related terminology: "${keyword}"`)
      }
    })
    
    // Grammar and spelling issues (simplified check)
    const grammarIssues = text.match(/\b(recieve|loose|there|your)\b/gi)
    if (grammarIssues && grammarIssues.length > 2) {
      minorConcerns.push('Multiple spelling/grammar errors detected')
    }
    
    // Determine overall risk level
    let riskLevel = 'safe'
    let riskScore = 0
    
    riskScore += redFlags.length * 3
    riskScore += warnings.length * 2
    riskScore += minorConcerns.length * 1
    
    if (riskScore >= 6) {
      riskLevel = 'high'
    } else if (riskScore >= 3) {
      riskLevel = 'medium'
    } else if (riskScore >= 1) {
      riskLevel = 'low'
    }
    
    return {
      riskLevel,
      riskScore,
      redFlags,
      warnings,
      minorConcerns,
      urls,
      summary: generateSummary(riskLevel, riskScore, redFlags.length, warnings.length)
    }
  }

  const generateSummary = (riskLevel, riskScore, redFlagCount, warningCount) => {
    switch (riskLevel) {
      case 'high':
        return `⚠️ HIGH RISK: This content shows multiple scam indicators. We strongly recommend avoiding this opportunity.`
      case 'medium':
        return `⚡ MODERATE RISK: Some concerning elements detected. Proceed with extreme caution and do thorough research.`
      case 'low':
        return `⚠️ LOW RISK: Minor concerns detected. While not necessarily a scam, remain vigilant.`
      default:
        return `✅ APPEARS SAFE: No significant scam indicators detected. Still recommended to verify independently.`
    }
  }

  const handleAnalyze = async () => {
    if (!inputText.trim()) return
    
    setIsAnalyzing(true)
    
    // Simulate API delay
    setTimeout(() => {
      const result = analyzeForScams(inputText)
      setAnalysisResult(result)
      setIsAnalyzing(false)
    }, 1500)
  }

  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return 'text-red-400'
      case 'medium': return 'text-yellow-400'
      case 'low': return 'text-orange-400'
      default: return 'text-green-400'
    }
  }

  const getRiskBg = (level) => {
    switch (level) {
      case 'high': return 'bg-red-500/20 border-red-500/30'
      case 'medium': return 'bg-yellow-500/20 border-yellow-500/30'
      case 'low': return 'bg-orange-500/20 border-orange-500/30'
      default: return 'bg-green-500/20 border-green-500/30'
    }
  }

  const exampleTexts = {
    url: 'https://coinbase-security-alert.com/urgent-verify',
    text: 'EXCLUSIVE OFFER! Double your Bitcoin in 24 hours! Celebrity endorsed crypto investment with guaranteed 500% returns. Limited time only - Act now before it\'s too late!'
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 mx-auto crypto-gradient rounded-2xl flex items-center justify-center mb-6">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Scam Detector</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Protect yourself from crypto scams. Analyze URLs, project descriptions, or social media posts for red flags.
          </p>
        </div>

        {/* Analysis Type Selector */}
        <div className="glass-effect rounded-2xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-white mb-4">What would you like to analyze?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setAnalysisType('url')}
              className={`p-4 rounded-xl border-2 transition-all ${
                analysisType === 'url'
                  ? 'border-crypto-purple bg-crypto-purple/20 text-white'
                  : 'border-white/20 hover:border-white/40 text-white/70'
              }`}
            >
              <ExternalLink className="w-6 h-6 mx-auto mb-2" />
              <div className="font-medium">Website URL</div>
              <div className="text-sm opacity-80">Check suspicious links</div>
            </button>
            
            <button
              onClick={() => setAnalysisType('text')}
              className={`p-4 rounded-xl border-2 transition-all ${
                analysisType === 'text'
                  ? 'border-crypto-purple bg-crypto-purple/20 text-white'
                  : 'border-white/20 hover:border-white/40 text-white/70'
              }`}
            >
              <AlertTriangle className="w-6 h-6 mx-auto mb-2" />
              <div className="font-medium">Text Content</div>
              <div className="text-sm opacity-80">Analyze project descriptions</div>
            </button>
          </div>
        </div>

        {/* Input Section */}
        <div className="glass-effect rounded-2xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h3 className="text-lg font-semibold text-white mb-2 sm:mb-0">
              {analysisType === 'url' ? 'Enter URL to Check' : 'Enter Text to Analyze'}
            </h3>
            
            <button
              onClick={() => setInputText(exampleTexts[analysisType])}
              className="text-crypto-purple hover:text-crypto-blue text-sm font-medium transition-colors"
            >
              Use Example
            </button>
          </div>
          
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              analysisType === 'url'
                ? 'Paste the suspicious URL here...'
                : 'Paste the text content, social media post, or project description here...'
            }
            className="w-full h-32 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:border-crypto-purple focus:outline-none focus:ring-2 focus:ring-crypto-purple/20 resize-none"
          />
          
          <div className="flex justify-between items-center mt-4">
            <div className="text-sm text-white/60">
              {inputText.length} characters
            </div>
            
            <button
              onClick={handleAnalyze}
              disabled={!inputText.trim() || isAnalyzing}
              className="flex items-center space-x-2 crypto-gradient text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Analyze for Scams</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Analysis Results */}
        {analysisResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Risk Summary */}
            <div className={`rounded-2xl p-6 border-2 ${getRiskBg(analysisResult.riskLevel)}`}>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {analysisResult.riskLevel === 'safe' ? (
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  ) : (
                    <AlertTriangle className={`w-8 h-8 ${getRiskColor(analysisResult.riskLevel)}`} />
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className={`text-xl font-bold mb-2 ${getRiskColor(analysisResult.riskLevel)}`}>
                    Risk Level: {analysisResult.riskLevel.toUpperCase()}
                  </h3>
                  <p className="text-white/90 leading-relaxed">
                    {analysisResult.summary}
                  </p>
                  
                  <div className="mt-4 text-sm text-white/70">
                    Risk Score: {analysisResult.riskScore}/10
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Analysis */}
            <div className="glass-effect rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Detailed Analysis</h3>
              
              <div className="space-y-6">
                {/* Red Flags */}
                {analysisResult.redFlags.length > 0 && (
                  <div>
                    <h4 className="text-red-400 font-semibold mb-3 flex items-center">
                      <AlertTriangle className="w-5 h-5 mr-2" />
                      Critical Red Flags ({analysisResult.redFlags.length})
                    </h4>
                    <ul className="space-y-2">
                      {analysisResult.redFlags.map((flag, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-red-400 mt-1">•</span>
                          <span className="text-white/80">{flag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Warnings */}
                {analysisResult.warnings.length > 0 && (
                  <div>
                    <h4 className="text-yellow-400 font-semibold mb-3 flex items-center">
                      <AlertTriangle className="w-5 h-5 mr-2" />
                      Warnings ({analysisResult.warnings.length})
                    </h4>
                    <ul className="space-y-2">
                      {analysisResult.warnings.map((warning, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-yellow-400 mt-1">•</span>
                          <span className="text-white/80">{warning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Minor Concerns */}
                {analysisResult.minorConcerns.length > 0 && (
                  <div>
                    <h4 className="text-orange-400 font-semibold mb-3 flex items-center">
                      <AlertTriangle className="w-5 h-5 mr-2" />
                      Minor Concerns ({analysisResult.minorConcerns.length})
                    </h4>
                    <ul className="space-y-2">
                      {analysisResult.minorConcerns.map((concern, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-orange-400 mt-1">•</span>
                          <span className="text-white/80">{concern}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* URLs Found */}
                {analysisResult.urls.length > 0 && (
                  <div>
                    <h4 className="text-crypto-blue font-semibold mb-3 flex items-center">
                      <ExternalLink className="w-5 h-5 mr-2" />
                      URLs Detected ({analysisResult.urls.length})
                    </h4>
                    <div className="space-y-2">
                      {analysisResult.urls.map((url, index) => (
                        <div key={index} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                          <span className="text-white/80 break-all">{url}</span>
                          <button
                            onClick={() => navigator.clipboard.writeText(url)}
                            className="text-crypto-purple hover:text-crypto-blue ml-2 flex-shrink-0"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* All Clear */}
                {analysisResult.redFlags.length === 0 && 
                 analysisResult.warnings.length === 0 && 
                 analysisResult.minorConcerns.length === 0 && (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-green-400 mb-2">
                      No Major Red Flags Detected
                    </h4>
                    <p className="text-white/70">
                      While this content appears safer, always do your own research before investing.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Recommendations */}
            <div className="glass-effect rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Safety Recommendations</h3>
              <div className="space-y-3 text-white/80">
                <div className="flex items-start space-x-2">
                  <span className="text-crypto-purple mt-1">•</span>
                  <span>Always verify information through multiple independent sources</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-crypto-purple mt-1">•</span>
                  <span>Never invest more than you can afford to lose</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-crypto-purple mt-1">•</span>
                  <span>Check project team credentials and development activity</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-crypto-purple mt-1">•</span>
                  <span>Be wary of pressure tactics and time-limited offers</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-crypto-purple mt-1">•</span>
                  <span>Trust your instincts - if something seems too good to be true, it probably is</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default ScamDetector