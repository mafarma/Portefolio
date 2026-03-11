import React from 'react'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts'
import { useDataStream } from '../../hooks/useDataStream'

const LiveChart: React.FC = () => {
  const data = useDataStream()

  return (
    <div className="w-full h-[300px] glass p-4 rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-accent-cyan font-mono text-sm uppercase tracking-tighter">Real-time ML Training Metrics</h3>
        <div className="flex gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse"></span>
          <span className="text-[10px] text-text-muted font-mono uppercase">Live Stream</span>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis 
            dataKey="timestamp" 
            hide 
          />
          <YAxis 
            domain={[0, 1]} 
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
            itemStyle={{ fontSize: '12px' }}
            labelStyle={{ display: 'none' }}
          />
          <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
          <Line 
            type="monotone" 
            dataKey="accuracy" 
            stroke="#22D3EE" 
            strokeWidth={2} 
            dot={false}
            isAnimationActive={false}
            name="Accuracy"
          />
          <Line 
            type="monotone" 
            dataKey="loss" 
            stroke="#F97316" 
            strokeWidth={2} 
            dot={false}
            isAnimationActive={false}
            name="Loss"
          />
          <Line 
            type="monotone" 
            dataKey="val_acc" 
            stroke="#8B5CF6" 
            strokeWidth={2} 
            dot={false}
            isAnimationActive={false}
            name="Val_Acc"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LiveChart
