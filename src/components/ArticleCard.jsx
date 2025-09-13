import React from 'react'
import { Clock, CheckCircle } from 'lucide-react'

const ArticleCard = ({ 
  module, 
  variant = 'standard', 
  isCompleted = false, 
  onClick,
  className = '' 
}) => {
  const baseClasses = 'block p-6 rounded-xl transition-custom hover:scale-105 cursor-pointer'
  
  const variants = {
    featured: 'gradient-card border-2 border-accent/30',
    standard: 'bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15'
  }

  const classes = `${baseClasses} ${variants[variant]} ${className}`

  return (
    <div onClick={onClick} className={classes}>
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-white line-clamp-2">
          {module.title}
        </h3>
        {isCompleted && (
          <CheckCircle className="w-5 h-5 text-success flex-shrink-0 ml-2" />
        )}
      </div>
      
      <p className="text-white/70 text-sm mb-4 line-clamp-3">
        {module.description || 'Learn the fundamentals of cryptocurrency in simple, jargon-free language.'}
      </p>
      
      <div className="flex items-center justify-between text-xs text-white/50">
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4" />
          <span>{module.estimatedTime || '5 min read'}</span>
        </div>
        <span className={`px-2 py-1 rounded-full ${
          module.difficulty === 'beginner' ? 'bg-success/20 text-success' :
          module.difficulty === 'intermediate' ? 'bg-warning/20 text-warning' :
          'bg-danger/20 text-danger'
        }`}>
          {module.difficulty || 'Beginner'}
        </span>
      </div>
    </div>
  )
}

export default ArticleCard