import React from 'react'
import { Clock, BookOpen, CheckCircle } from 'lucide-react'

export default function ArticleCard({ 
  module,
  variant = 'standard',
  isCompleted = false,
  onClick,
  className = ''
}) {
  const { title, description, estimatedTime, difficultyLevel, tags } = module

  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800'
  }

  return (
    <div
      className={`bg-surface rounded-lg shadow-card p-6 hover:shadow-lg transition-all duration-200 cursor-pointer ${
        variant === 'featured' ? 'border-2 border-accent' : ''
      } ${className}`}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary mb-2 leading-tight">
            {title}
          </h3>
          <p className="text-text-secondary small line-clamp-2">
            {description}
          </p>
        </div>
        {isCompleted && (
          <CheckCircle className="text-success ml-4 flex-shrink-0" size={20} />
        )}
      </div>

      {/* Tags */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded-md"
            >
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded-md">
              +{tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center text-text-secondary">
            <Clock size={14} className="mr-1" />
            <span>{estimatedTime}</span>
          </div>
          <div className="flex items-center text-text-secondary">
            <BookOpen size={14} className="mr-1" />
            <span className="capitalize">{difficultyLevel}</span>
          </div>
        </div>
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            difficultyColors[difficultyLevel] || difficultyColors.beginner
          }`}
        >
          {difficultyLevel}
        </span>
      </div>
    </div>
  )
}