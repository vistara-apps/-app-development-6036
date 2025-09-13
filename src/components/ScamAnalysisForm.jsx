import React, { useState } from 'react'
import { Search, Link, FileText, AlertTriangle, CheckCircle, X } from 'lucide-react'
import CTAButton from './CTAButton'

export default function ScamAnalysisForm({ variant = 'url' }) {
  const [input, setInput] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const [analysisType, setAnalysisType] = useState(variant)

  const analyzeInput = async () => {
    if (!input.trim()) return

    setIsAnalyzing(true)
    setResult(null)

    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mock analysis logic
    const analysis = performScamAnalysis(input, analysisType)
    setResult(analysis)
    setIsAnalyzing(false)
  }

  const performScamAnalysis = (text, type) => {
    const redFlags = []
    const greenFlags = []
    let riskLevel = 'low'

    // Common scam indicators
    const scamKeywords = [
      'guaranteed returns', 'risk-free', 'double your money', 'get rich quick',
      'limited time offer', 'act now', 'send crypto', 'verify wallet',
      'urgent action required', 'exclusive opportunity', 'too good to be true'
    ]

    const suspiciousDomains = ['bit.ly', 'tinyurl.com', 't.co']
    const legitimateDomains = ['coinbase.com', 'binance.com', 'ethereum.org', 'bitcoin.org']

    const textLower = text.toLowerCase()

    // Check for scam keywords
    scamKeywords.forEach(keyword => {
      if (textLower.includes(keyword)) {
        redFlags.push(`Contains suspicious phrase: "${keyword}"`)
        riskLevel = 'high'
      }
    })

    if (type === 'url') {
      // URL-specific checks
      if (suspiciousDomains.some(domain => textLower.includes(domain))) {
        redFlags.push('Uses URL shortener - could hide destination')
        riskLevel = riskLevel === 'low' ? 'medium' : 'high'
      }

      if (legitimateDomains.some(domain => textLower.includes(domain))) {
        greenFlags.push('Contains legitimate crypto domain')
      }

      if (textLower.includes('https://')) {
        greenFlags.push('Uses secure HTTPS protocol')
      } else if (textLower.includes('http://')) {
        redFlags.push('Uses insecure HTTP protocol')
        riskLevel = riskLevel === 'low' ? 'medium' : riskLevel
      }

      // Check for suspicious TLDs
      const suspiciousTlds = ['.tk', '.ml', '.ga', '.cf']
      if (suspiciousTlds.some(tld => textLower.includes(tld))) {
        redFlags.push('Uses suspicious top-level domain')
        riskLevel = 'high'
      }
    }

    // Grammar and spelling checks
    const grammarIssues = ['recieve', 'loose', 'there wallet', 'you\'re money']
    grammarIssues.forEach(issue => {
      if (textLower.includes(issue)) {
        redFlags.push('Contains spelling/grammar errors (common in scams)')
        riskLevel = riskLevel === 'low' ? 'medium' : riskLevel
      }
    })

    // Urgency indicators
    const urgencyWords = ['urgent', 'immediate', 'expires', 'limited time', 'hurry']
    urgencyWords.forEach(word => {
      if (textLower.includes(word)) {
        redFlags.push(`Uses urgency tactics: "${word}"`)
        riskLevel = riskLevel === 'low' ? 'medium' : riskLevel
      }
    })

    if (redFlags.length === 0) {
      greenFlags.push('No obvious red flags detected')
    }

    return {
      riskLevel,
      redFlags,
      greenFlags,
      summary: generateSummary(riskLevel, redFlags.length),
      timestamp: new Date().toISOString()
    }
  }

  const generateSummary = (riskLevel, redFlagCount) => {
    if (riskLevel === 'high') {
      return 'HIGH RISK: This appears to be a potential scam. Do not proceed.'
    } else if (riskLevel === 'medium') {
      return 'MEDIUM RISK: Exercise caution. Verify independently before proceeding.'
    } else {
      return 'LOW RISK: No major red flags detected, but always stay vigilant.'
    }
  }

  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return 'text-danger'
      case 'medium': return 'text-warning'
      case 'low': return 'text-success'
      default: return 'text-text-secondary'
    }
  }

  const getRiskIcon = (level) => {
    switch (level) {
      case 'high': return <AlertTriangle className="text-danger" size={20} />
      case 'medium': return <AlertTriangle className="text-warning" size={20} />
      case 'low': return <CheckCircle className="text-success" size={20} />
      default: return null
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Input Type Selector */}
      <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
        <button
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-colors ${
            analysisType === 'url' ? 'bg-surface shadow-sm' : 'text-text-secondary'
          }`}
          onClick={() => setAnalysisType('url')}
        >
          <Link size={16} />
          <span>URL Analysis</span>
        </button>
        <button
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-colors ${
            analysisType === 'text' ? 'bg-surface shadow-sm' : 'text-text-secondary'
          }`}
          onClick={() => setAnalysisType('text')}
        >
          <FileText size={16} />
          <span>Text Analysis</span>
        </button>
      </div>

      {/* Input Form */}
      <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
        <label className="block text-sm font-medium text-text-primary mb-2">
          {analysisType === 'url' ? 'Enter URL to analyze' : 'Enter text to analyze'}
        </label>
        <div className="relative">
          <textarea
            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
            rows={analysisType === 'url' ? 2 : 4}
            placeholder={
              analysisType === 'url' 
                ? 'https://example.com/crypto-investment'
                : 'Paste the message, social media post, or project description here...'
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <CTAButton
          variant="primary"
          className="w-full mt-4"
          onClick={analyzeInput}
          disabled={!input.trim() || isAnalyzing}
        >
          {isAnalyzing ? (
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              <span>Analyzing...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Search size={16} />
              <span>Analyze for Scams</span>
            </div>
          )}
        </CTAButton>
      </div>

      {/* Results */}
      {result && (
        <div className="bg-surface rounded-lg shadow-card p-6 animate-fade-in">
          <div className="flex items-center space-x-3 mb-4">
            {getRiskIcon(result.riskLevel)}
            <h3 className="text-lg font-semibold text-text-primary">Analysis Results</h3>
          </div>

          {/* Risk Level */}
          <div className="mb-6">
            <div className={`text-lg font-medium ${getRiskColor(result.riskLevel)} mb-2`}>
              Risk Level: {result.riskLevel.toUpperCase()}
            </div>
            <p className="text-text-secondary">{result.summary}</p>
          </div>

          {/* Red Flags */}
          {result.redFlags.length > 0 && (
            <div className="mb-6">
              <h4 className="font-medium text-danger mb-3 flex items-center">
                <X size={16} className="mr-2" />
                Red Flags ({result.redFlags.length})
              </h4>
              <ul className="space-y-2">
                {result.redFlags.map((flag, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <AlertTriangle size={16} className="text-danger mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary small">{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Green Flags */}
          {result.greenFlags.length > 0 && (
            <div className="mb-6">
              <h4 className="font-medium text-success mb-3 flex items-center">
                <CheckCircle size={16} className="mr-2" />
                Positive Indicators ({result.greenFlags.length})
              </h4>
              <ul className="space-y-2">
                {result.greenFlags.map((flag, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary small">{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Disclaimer */}
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-text-secondary small">
              ⚠️ This analysis is for educational purposes only. Always do your own research and consult multiple sources before making any investment decisions.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}