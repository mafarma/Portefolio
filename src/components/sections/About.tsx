import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { MapPin, Target, Heart } from 'lucide-react'

const About: React.FC = () => {
  const { t } = useTranslation()

  return (
    <section id="about" className="py-24 bg-bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl mb-8">
              {t('about.title')} <span className="text-accent-sun">{t('about.accent')}</span>
            </h2>
            
            <div className="space-y-6 text-text-muted font-subtitle text-lg leading-relaxed">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-sun/10 flex items-center justify-center text-accent-sun">
                  <Target size={24} />
                </div>
                <div>
                  <h4 className="font-bold">{t('about.mission')}</h4>
                  <p className="text-xs text-text-muted">{t('about.mission_subtitle')}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group cursor-help">
                <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan group-hover:scale-110 transition-transform">
                  <Heart size={24} />
                </div>
                <div>
                  <h4 className="font-bold">{t('about.hobby')}</h4>
                  <p className="text-xs text-text-muted">{t('about.hobby_subtitle')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Area (Photo & Map) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden border-2 border-accent-sun/30 glow-orange">
              <img 
                src="/assets/images/profile/profile.jpg" 
                alt="Abdoul Razak GANSORE" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600x600/131F2E/F97316?text=AR.GANSORE'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-60" />
            </div>

            <div className="absolute -bottom-10 -right-10 w-64 h-64 glass rounded-2xl p-6 hidden md:block z-20">
              <div className="flex items-center gap-2 text-accent-cyan font-mono text-[10px] mb-4">
                <MapPin size={12} /> <span>BURKINA FASO, BF</span>
              </div>
              
              <div className="relative w-full h-32 bg-bg-primary/50 rounded-lg overflow-hidden flex items-center justify-center border border-glass-border">
                <div className="text-[40px]">🇧🇫</div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-sun opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-sun"></span>
                  </span>
                  <span className="absolute top-4 left-0 text-[8px] font-mono text-white whitespace-nowrap">Ouagadougou</span>
                </div>
                <div className="absolute top-[60%] left-[35%]">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan block"></span>
                  <span className="absolute top-2 -left-4 text-[6px] font-mono text-text-muted whitespace-nowrap">Bobo-Dioulasso</span>
                </div>
              </div>
              
              <p className="text-[10px] text-text-muted mt-4 font-mono leading-tight">
                {t('about.map_legend')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
