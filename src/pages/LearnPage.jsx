import React, { useState } from 'react'
import { Search, Filter, Clock, BookOpen, Star } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { getAllModules, searchModules, getModulesByDifficulty } from '../data/learningModules'
import ArticleCard from '../components/ArticleCard'
import ProgressBar from '../components/ProgressBar'

export default function LearnPage() {
  const { user, learningProgress, personalizedPath, updateProgress } = useUser()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [selectedModule, setSelectedModule] = useState(null)

  const allModules = getAllModules()
  
  // Filter modules based on search and difficulty
  const filteredModules = (() => {
    let modules = searchQuery ? searchModules(searchQuery) : allModules
    
    if (selectedDifficulty !== 'all') {
      modules = modules.filter(module => module.difficultyLevel === selectedDifficulty)
    }
    
    return modules
  })()

  // Get personalized modules
  const personalizedModules = personalizedPath
    .map(moduleId => allModules.find(m => m.id === moduleId))
    .filter(Boolean)

  const isModuleCompleted = (moduleId) => {
    return learningProgress[moduleId]?.completed || false
  }

  const markAsCompleted = (moduleId) => {
    updateProgress(moduleId)
  }

  const completedCount = personalizedPath.filter(moduleId => isModuleCompleted(moduleId)).length
  const progressPercentage = personalizedPath.length > 0 ? (completedCount / personalizedPath.length) * 100 : 0

  if (selectedModule) {
    return (
      <ModuleViewer
        module={selectedModule}
        isCompleted={isModuleCompleted(selectedModule.id)}
        onBack={() => setSelectedModule(null)}
        onComplete={() => markAsCompleted(selectedModule.id)}
      />
    )
  }

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          Learn Cryptocurrency
        </h1>
        <p className="text-text-secondary body-large">
          Master crypto concepts with jargon-free explanations and interactive content.
        </p>
      </div>

      {/* Progress Overview */}
      {personalizedPath.length > 0 && (
        <div className="bg-surface rounded-xl shadow-card p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Your Learning Progress</h2>
            <span className="text-text-secondary small">{completedCount} of {personalizedPath.length} completed</span>
          </div>
          <ProgressBar value={progressPercentage} className="mb-4" />
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center text-accent">
              <Star size={16} className="mr-1" />
              <span>Personalized Path</span>
            </div>
            <div className="flex items-center text-text-secondary">
              <Clock size={16} className="mr-1" />
              <span>Estimated: {personalizedPath.length * 8} minutes total</span>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search learning modules..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="relative">
          <Filter size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
          <select
            className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent appearance-none bg-surface"
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Personalized Path Section */}
      {personalizedModules.length > 0 && !searchQuery && selectedDifficulty === 'all' && (
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <Star size={24} className="text-warning mr-2" />
            <h2 className="text-2xl font-bold text-text-primary">Your Personalized Path</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalizedModules.map((module) => (
              <ArticleCard
                key={module.id}
                module={module}
                variant="featured"
                isCompleted={isModuleCompleted(module.id)}
                onClick={() => setSelectedModule(module)}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Modules Section */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-6">
          {searchQuery ? `Search Results (${filteredModules.length})` : 'All Learning Modules'}
        </h2>
        
        {filteredModules.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen size={48} className="text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No modules found</h3>
            <p className="text-text-secondary">Try adjusting your search terms or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((module) => (
              <ArticleCard
                key={module.id}
                module={module}
                isCompleted={isModuleCompleted(module.id)}
                onClick={() => setSelectedModule(module)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Module Viewer Component
function ModuleViewer({ module, isCompleted, onBack, onComplete }) {
  const [hasRead, setHasRead] = useState(false)

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target
    const scrollPercentage = (scrollTop + clientHeight) / scrollHeight
    
    if (scrollPercentage > 0.8 && !hasRead) {
      setHasRead(true)
    }
  }

  const handleComplete = () => {
    if (hasRead && !isCompleted) {
      onComplete()
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-primary hover:text-blue-600 mb-4 transition-colors"
        >
          ← Back to Learning
        </button>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">{module.title}</h1>
            <p className="text-text-secondary body-large">{module.description}</p>
          </div>
          {isCompleted && (
            <div className="flex items-center text-success">
              <BookOpen size={20} className="mr-2" />
              <span className="font-medium">Completed</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-4 text-sm text-text-secondary">
          <div className="flex items-center">
            <Clock size={16} className="mr-1" />
            <span>{module.estimatedTime}</span>
          </div>
          <div className="flex items-center">
            <BookOpen size={16} className="mr-1" />
            <span className="capitalize">{module.difficultyLevel}</span>
          </div>
          {module.tags && (
            <div className="flex flex-wrap gap-2">
              {module.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 rounded-md text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="bg-surface rounded-xl shadow-card p-8 mb-8">
        <div
          className="prose prose-lg max-w-none"
          onScroll={handleScroll}
          style={{ maxHeight: '80vh', overflowY: 'auto' }}
        >
          <div dangerouslySetInnerHTML={{ 
            __html: module.content
              .replace(/^# /gm, '<h1 class="text-2xl font-bold text-text-primary mb-4">')
              .replace(/^## /gm, '<h2 class="text-xl font-semibold text-text-primary mb-3 mt-6">')
              .replace(/^### /gm, '<h3 class="text-lg font-medium text-text-primary mb-2 mt-4">')
              .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-text-primary">$1</strong>')
              .replace(/\*(.*?)\*/g, '<em>$1</em>')
              .replace(/^- (.*$)/gm, '<li class="mb-1">$1</li>')
              .replace(/\n\n/g, '</p><p class="text-text-secondary mb-4">')
              .replace(/^(?!<[h|l])/gm, '<p class="text-text-secondary mb-4">')
              .replace(/<\/p><p[^>]*>$/g, '')
          }} 
        />
        </div>
      </div>

      {/* Completion Button */}
      {!isCompleted && (
        <div className="bg-surface rounded-xl shadow-card p-6 text-center">
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            Mark as Complete
          </h3>
          <p className="text-text-secondary mb-4">
            {hasRead 
              ? "Great job reading through the content! Mark this module as complete to track your progress."
              : "Read through the content above to unlock the completion button."
            }
          </p>
          <button
            onClick={handleComplete}
            disabled={!hasRead}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              hasRead
                ? 'bg-accent text-white hover:bg-green-600'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            {hasRead ? 'Mark as Complete' : 'Keep Reading to Unlock'}
          </button>
        </div>
      )}
    </div>
  )
}