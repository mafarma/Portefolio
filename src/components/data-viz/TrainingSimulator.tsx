import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, RotateCcw, CheckCircle2, Loader2 } from 'lucide-react'

const TrainingSimulator: React.FC = () => {
  const [isTraining, setIsTraining] = useState(false)
  const [progress, setProgress] = useState(0)
  const [epoch, setEpoch] = useState(0)
  const [accuracy, setAccuracy] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  const totalEpochs = 10

  useEffect(() => {
    let interval: number | undefined

    if (isTraining && epoch < totalEpochs) {
      interval = window.setInterval(() => {
        setEpoch(prev => prev + 1)
        setProgress(prev => (prev + (100 / totalEpochs)))
        setAccuracy(prev => prev + (0.94 / totalEpochs) + (Math.random() * 0.02))
      }, 1000)
    } else if (epoch >= totalEpochs) {
      setIsTraining(false)
      setIsFinished(true)
      setAccuracy(0.9418)
      setProgress(100)
    }

    return () => clearInterval(interval)
  }, [isTraining, epoch])

  const startTraining = () => {
    setIsTraining(true)
    setIsFinished(false)
    setEpoch(0)
    setProgress(0)
    setAccuracy(0)
  }

  const reset = () => {
    setIsTraining(false)
    setIsFinished(false)
    setEpoch(0)
    setProgress(0)
    setAccuracy(0)
  }

  return (
    <div className="w-full h-[300px] glass p-6 rounded-xl flex flex-col justify-between">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-accent-sun font-mono text-sm uppercase tracking-tighter">ML Training Simulation</h3>
        <div className="text-[10px] text-text-muted font-mono uppercase tracking-widest">Epoch {epoch}/{totalEpochs}</div>
      </div>

      <div className="flex-grow flex flex-col justify-center gap-6">
        <div className="relative h-4 bg-bg-primary rounded-full overflow-hidden border border-glass-border">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent-sun to-accent-cyan"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-bg-primary/50 p-3 rounded-lg border border-glass-border">
            <span className="block text-[10px] text-text-muted uppercase font-mono">Accuracy</span>
            <span className="text-xl font-mono text-accent-cyan">{(accuracy * 100).toFixed(2)}%</span>
          </div>
          <div className="bg-bg-primary/50 p-3 rounded-lg border border-glass-border">
            <span className="block text-[10px] text-text-muted uppercase font-mono">Current Status</span>
            <span className="text-sm font-bold truncate">
              {isTraining ? (
                <span className="text-accent-green flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin" /> Training...
                </span>
              ) : isFinished ? (
                <span className="text-accent-cyan flex items-center gap-2">
                  <CheckCircle2 size={14} /> Converged
                </span>
              ) : (
                <span className="text-text-muted">Idle</span>
              )}
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        {!isFinished && !isTraining && (
          <button 
            onClick={startTraining}
            className="flex-grow py-2 bg-accent-sun text-white rounded-lg flex items-center justify-center gap-2 font-bold hover:glow-orange transition-all"
          >
            <Play size={16} fill="currentColor" /> Lancer l'entraînement
          </button>
        )}
        
        {isTraining && (
          <button 
            disabled
            className="flex-grow py-2 bg-accent-sun/50 text-white/50 rounded-lg flex items-center justify-center gap-2 font-bold cursor-not-allowed"
          >
            <Loader2 size={16} className="animate-spin" /> Entraînement en cours...
          </button>
        )}

        {isFinished && (
          <button 
            onClick={reset}
            className="flex-grow py-2 border border-accent-cyan text-accent-cyan rounded-lg flex items-center justify-center gap-2 font-bold hover:bg-accent-cyan/10 transition-all"
          >
            <RotateCcw size={16} /> Réinitialiser
          </button>
        )}
      </div>
    </div>
  )
}

export default TrainingSimulator
