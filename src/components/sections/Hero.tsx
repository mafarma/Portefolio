import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import NeuralNetworkBackground from '../ui/NeuralNetworkBackground'
import GlitchText from '../ui/GlitchText'
import { Smartphone, Activity, Briefcase } from 'lucide-react'

const MetricCard: React.FC<{ icon: React.ReactNode, value: string, label: string }> = ({ icon, value, label }) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.02 }}
    className="glass p-5 rounded-3xl flex items-center gap-4 min-w-[180px] group cursor-default"
  >
    <div className="text-accent-sun bg-accent-sun/10 p-3 rounded-2xl group-hover:bg-accent-sun group-hover:text-white transition-all duration-500">
      {icon}
    </div>
    <div>
      <div className="text-2xl font-bold font-title">{value}</div>
      <div className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-mono">{label}</div>
    </div>
  </motion.div>
)

const Hero: React.FC = () => {
  const { t } = useTranslation()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-32 md:py-40">
      <NeuralNetworkBackground />
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-accent-green text-[10px] font-mono mb-12 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse shadow-[0_0_10px_#A3E635]" />
            🤖 Vibe Coding | IA-Assisted Developer
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-6xl md:text-9xl font-title tracking-tighter leading-none mb-4">
              <GlitchText text="Abdoul Razak" className="text-accent-sun block mb-2" />
              <GlitchText text="GANSORE" className="text-text-primary block" />
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg md:text-xl text-text-muted font-subtitle mb-14 max-w-3xl leading-relaxed"
          >
            {t('hero.subtitle')} <br />
            <span className="inline-block mt-4 px-4 py-1 rounded-full border border-accent-cyan/20 text-accent-cyan font-mono text-xs bg-accent-cyan/5">
              {t('hero.location')}
            </span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center gap-6 mb-20"
          >
            <MetricCard icon={<Smartphone size={24} />} value="3" label={t('hero.apps_mobile')} />
            <MetricCard icon={<Activity size={24} />} value="R²=0.94" label={t('hero.ai_model')} />
            <MetricCard icon={<Briefcase size={24} />} value="5+" label={t('hero.pharma_repos')} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <motion.a 
              href="#projects" 
              whileHover={{ scale: 1.05, rotate: -1 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-accent-cyan text-bg-primary rounded-2xl font-bold transition-all shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:shadow-[0_0_50px_rgba(34,211,238,0.5)]"
            >
              {t('common.view_projects')}
            </motion.a>
            <motion.a 
              href="#contact" 
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 border-2 border-accent-sun text-accent-sun rounded-2xl font-bold hover:bg-accent-sun/5 transition-all"
            >
              {t('common.contact_me')}
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Explore Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-text-muted flex flex-col items-center gap-3 cursor-pointer group"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[9px] font-mono uppercase tracking-[0.4em] group-hover:text-accent-cyan transition-colors">{t('hero.explore')}</span>
        <div className="w-px h-16 bg-gradient-to-b from-accent-cyan via-accent-sun to-transparent" />
      </motion.div>
    </section>
  )
}

export default Hero
