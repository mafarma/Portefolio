import React from 'react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts'
import { motion } from 'framer-motion'

const SHAP_DATA = [
  { name: 'Parasitémie', value: 0.45, description: 'Concentration de parasites' },
  { name: 'Hémoglobine', value: 0.32, description: 'Taux sanguin' },
  { name: 'Âge', value: -0.28, description: 'Facteur de risque' },
  { name: 'Température', value: 0.22, description: 'Fièvre détectée' },
  { name: 'Saison', value: 0.18, description: 'Pic saisonnier' },
  { name: 'Zone Géo', value: -0.15, description: 'Localisation' },
]

const SHAPChart: React.FC = () => {
  return (
    <div className="w-full h-[300px] glass p-4 rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-accent-violet font-mono text-sm uppercase tracking-tighter">Feature Importance (SHAP)</h3>
        <span className="text-[10px] text-text-muted font-mono uppercase tracking-widest">Model: Malaria-CNN-v2</span>
      </div>
      
      <ResponsiveContainer width="100%" height="80%">
        <BarChart
          layout="vertical"
          data={SHAP_DATA}
          margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
          <XAxis 
            type="number" 
            hide 
            domain={[-0.5, 0.5]}
          />
          <YAxis 
            dataKey="name" 
            type="category" 
            tick={{ fill: '#f1f5f9', fontSize: 11, fontWeight: 'bold' }}
            axisLine={false}
            tickLine={false}
            width={80}
          />
          <Tooltip 
            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
            itemStyle={{ fontSize: '12px' }}
            formatter={(value: number) => [value.toFixed(3), 'SHAP Value']}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {SHAP_DATA.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.value > 0 ? '#22D3EE' : '#F97316'} 
                fillOpacity={0.8}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      
      <div className="flex justify-between mt-2 text-[10px] font-mono text-text-muted px-2">
        <span>← Impact Négatif</span>
        <span>Neutral</span>
        <span>Impact Positif →</span>
      </div>
    </div>
  )
}

export default SHAPChart
