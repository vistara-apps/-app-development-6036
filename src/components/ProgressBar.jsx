import React from 'react'

export default function ProgressBar({ 
  value, 
  max = 100, 
  variant = 'linear',
  size = 'md',
  showPercentage = true,
  className = '' 
}) {
  const percentage = Math.round((value / max) * 100)
  
  if (variant === 'circular') {
    const radius = size === 'sm' ? 20 : size === 'lg' ? 35 : 30
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference - (percentage / 100) * circumference
    
    return (
      <div className={`relative ${className}`}>
        <svg
          className="transform -rotate-90"
          width={radius * 2 + 10}
          height={radius * 2 + 10}
        >
          <circle
            cx={radius + 5}
            cy={radius + 5}
            r={radius}
            stroke="currentColor"
            strokeWidth="3"
            fill="transparent"
            className="text-gray-200"
          />
          <circle
            cx={radius + 5}
            cy={radius + 5}
            r={radius}
            stroke="currentColor"
            strokeWidth="3"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="text-accent transition-all duration-300"
            strokeLinecap="round"
          />
        </svg>
        {showPercentage && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-medium text-text-primary">{percentage}%</span>
          </div>
        )}
      </div>
    )
  }
  
  // Linear progress bar
  const heights = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  }
  
  return (
    <div className={`w-full ${className}`}>
      {showPercentage && (
        <div className="flex justify-between text-sm text-text-secondary mb-1">
          <span>Progress</span>
          <span>{percentage}%</span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full ${heights[size]}`}>
        <div
          className={`bg-accent ${heights[size]} rounded-full transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}