import { useState, useEffect } from 'react'

export interface DataPoint {
  timestamp: number
  accuracy: number
  loss: number
  val_acc: number
}

export const useDataStream = () => {
  const [data, setData] = useState<DataPoint[]>([])

  useEffect(() => {
    // Initial data
    const initialData = Array.from({ length: 20 }, (_, i) => ({
      timestamp: Date.now() - (20 - i) * 2000,
      accuracy: parseFloat((0.80 + Math.random() * 0.1).toFixed(4)),
      loss: parseFloat((0.40 - Math.random() * 0.1).toFixed(4)),
      val_acc: parseFloat((0.75 + Math.random() * 0.1).toFixed(4)),
    }))
    setData(initialData)

    const interval = setInterval(() => {
      setData(prev => {
        const lastPoint = prev[prev.length - 1]
        const nextAccuracy = Math.min(0.98, lastPoint.accuracy + (Math.random() * 0.02 - 0.005))
        const nextLoss = Math.max(0.05, lastPoint.loss - (Math.random() * 0.02 - 0.005))
        const nextValAcc = Math.min(0.96, lastPoint.val_acc + (Math.random() * 0.02 - 0.005))

        return [...prev.slice(-19), {
          timestamp: Date.now(),
          accuracy: parseFloat(nextAccuracy.toFixed(4)),
          loss: parseFloat(nextLoss.toFixed(4)),
          val_acc: parseFloat(nextValAcc.toFixed(4)),
        }]
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return data
}
