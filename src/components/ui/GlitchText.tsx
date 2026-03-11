import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface GlitchTextProps {
  text: string
  className?: string
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, className }) => {
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    const triggerGlitch = () => {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), 200)
    }

    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        triggerGlitch()
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`relative inline-block ${className}`}>
      <motion.span
        className="relative z-10 block"
        animate={isGlitching ? {
          x: [0, -2, 2, -1, 0],
          skew: [0, -1, 1, 0]
        } : {}}
      >
        {text}
      </motion.span>
      
      {isGlitching && (
        <>
          <span className="absolute top-0 left-0 -z-10 text-accent-cyan opacity-70 animate-pulse" style={{ transform: 'translate(-2px, 1px)' }}>
            {text}
          </span>
          <span className="absolute top-0 left-0 -z-20 text-accent-sun opacity-70 animate-pulse" style={{ transform: 'translate(2px, -1px)' }}>
            {text}
          </span>
        </>
      )}
    </div>
  )
}

export default GlitchText
