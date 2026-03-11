import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Database, Zap, Cpu, Activity, BarChart3, Terminal as TerminalIcon } from 'lucide-react'
import LiveChart from '../data-viz/LiveChart'
import SHAPChart from '../data-viz/SHAPChart'
import TrainingSimulator from '../data-viz/TrainingSimulator'
import TerminalLogs from '../data-viz/TerminalLogs'

const DataLab: React.FC = () => {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('metrics')

  const tabs = [
    { id: 'metrics', name: 'Live Metrics', icon: <Activity size={18} /> },
    { id: 'simulation', name: 'ML Training', icon: <Cpu size={18} /> },
    { id: 'shap', name: 'SHAP Analysis', icon: <BarChart3 size={18} /> },
    { id: 'terminal', name: 'DB Monitor', icon: <TerminalIcon size={18} /> },
  ]

  return (
    <section id="datalab" className="py-24 bg-bg-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-accent-cyan/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -left-24 w-96 h-96 bg-accent-sun/10 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-accent-cyan font-mono text-sm mb-4"
            >
              <Zap size={16} /> <span>{t('datalab.signature')}</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl mb-6"
            >
              {t('datalab.title')} <span className="text-accent-sun">{t('datalab.title_accent')}</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-text-muted font-subtitle text-lg"
            >
              {t('datalab.description')}
            </motion.p>
          </div>

          <div className="flex bg-bg-primary/50 p-1 border border-glass-border rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  activeTab === tab.id 
                    ? 'bg-accent-sun text-white shadow-lg' 
                    : 'text-text-muted hover:text-text-primary hover:bg-white/5'
                }`}
              >
                {tab.icon} <span className="hidden sm:inline">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Visualizer Area */}
          <div className="lg:col-span-8">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              {activeTab === 'metrics' && <LiveChart />}
              {activeTab === 'simulation' && <TrainingSimulator />}
              {activeTab === 'shap' && <SHAPChart />}
              {activeTab === 'terminal' && <TerminalLogs />}
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <div className="glass p-4 rounded-xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent-cyan/10 flex items-center justify-center text-accent-cyan">
                  <Database size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-text-muted uppercase font-mono">DB Health</div>
                  <div className="text-lg font-bold">99.9%</div>
                </div>
              </div>
              <div className="glass p-4 rounded-xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent-sun/10 flex items-center justify-center text-accent-sun">
                  <Activity size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-text-muted uppercase font-mono">{t('hero.ai_model')}</div>
                  <div className="text-lg font-bold">R² = 0.94</div>
                </div>
              </div>
              <div className="glass p-4 rounded-xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent-violet/10 flex items-center justify-center text-accent-violet">
                  <Zap size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-text-muted uppercase font-mono">Uptime</div>
                  <div className="text-lg font-bold">365d</div>
                </div>
              </div>
            </div>
          </div>

          {/* Side Stats/Info Area */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="glass p-6 rounded-xl flex-grow">
              <h4 className="font-title text-xl mb-4 border-b border-glass-border pb-4">
                {t('datalab.why_lab')}
              </h4>
              <ul className="space-y-4 font-subtitle text-sm text-text-muted">
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-sun mt-1.5 shrink-0" />
                  <span>{t('datalab.reason1')}</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan mt-1.5 shrink-0" />
                  <span>{t('datalab.reason2')}</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-violet mt-1.5 shrink-0" />
                  <span>{t('datalab.reason3')}</span>
                </li>
              </ul>
              
              <div className="mt-8 p-4 bg-bg-primary/50 rounded-lg border border-glass-border italic text-xs">
                "Ce lab est connecté à des simulations basées sur mes projets réels en santé et mobile."
              </div>
            </div>

            <div className="glass p-6 rounded-xl overflow-hidden relative group cursor-pointer">
              <div className="absolute top-0 right-0 w-16 h-16 bg-accent-sun/20 rotate-45 translate-x-8 -translate-y-8 group-hover:bg-accent-sun/40 transition-colors" />
              <div className="text-accent-sun font-mono text-[10px] mb-2">{t('datalab.live_stats')}</div>
              <div className="text-2xl font-bold mb-1">1,247</div>
              <div className="text-text-muted text-xs uppercase tracking-widest font-mono">{t('datalab.models_trained')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DataLab
