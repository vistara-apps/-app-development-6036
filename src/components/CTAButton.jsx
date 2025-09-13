import React from 'react'
import { Link } from 'react-router-dom'

const CTAButton = ({ 
  children, 
  variant = 'primary', 
  to, 
  onClick, 
  disabled = false, 
  className = '',
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-custom focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 shadow-card',
    secondary: 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/20',
    outline: 'border-2 border-white/30 text-white hover:bg-white/10',
  }

  const classes = `${baseClasses} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...props}
    >
      {children}
    </button>
  )
}

export default CTAButton