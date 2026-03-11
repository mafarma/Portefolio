import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Briefcase, Code, Network } from 'lucide-react'

interface ExperienceItem {
  id: number
  roleKey: string
  companyKey: string
  period: string
  descKey: string
  icon: React.ReactNode
  color: string
}

const Experience: React.FC = () => {
  const { t } = useTranslation()

  const experiences: ExperienceItem[] = [
    {
      id: 1,
      roleKey: "experience.exp1.role",
      companyKey: "experience.exp1.company",
      period: "2024 – 2025",
      descKey: "experience.exp1.desc",
      icon: <Briefcase size={20} />,
      color: "accent-sun"
    },
    {
      id: 2,
      roleKey: "experience.exp2.role",
      companyKey: "experience.exp2.company",
      period: "2023 – 2024",
      descKey: "experience.exp2.desc",
      icon: <Code size={20} />,
      color: "accent-cyan"
    },
    {
      id: 3,
      roleKey: "experience.exp3.role",
      companyKey: "experience.exp3.company",
      period: "2022 – 2023",
      descKey: "experience.exp3.desc",
      icon: <Code size={20} />,
      color: "accent-violet"
    },
    {
      id: 4,
      roleKey: "experience.exp4.role",
      companyKey: "experience.exp4.company",
      period: "2016 – 2022",
      descKey: "experience.exp4.desc",
      icon: <Network size={20} />,
      color: "accent-green"
    }
  ]

  return (
    <section id="experience" className="py-24 bg-bg-primary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl"
          >
            {t('experience.title')} <span className="text-accent-sun">{t('experience.accent')}</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            className="w-24 h-1 bg-accent-cyan mx-auto mt-4 origin-left"
          />
        </div>

        <div className="max-w-5xl mx-auto relative pt-8">
          {/* Timeline logic ... */}
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0
            return (
              <div key={exp.id} className={`relative flex flex-col md:flex-row items-center mb-16 last:mb-0 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-glass-border hidden md:block" />
                <div className={`absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full glass border-2 border-${exp.color} flex items-center justify-center z-10 hidden md:flex`}>
                  <div className={`text-${exp.color}`}>{exp.icon}</div>
                </div>
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`w-full md:w-[45%] glass p-6 rounded-2xl relative ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}
                >
                  <div className={`inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-${exp.color}/10 text-${exp.color} mb-4`}>
                    {exp.period}
                  </div>
                  <h3 className="text-xl font-bold mb-1">{t(exp.roleKey)}</h3>
                  <div className="text-accent-cyan text-sm font-subtitle mb-4">@ {t(exp.companyKey)}</div>
                  <p className="text-text-muted text-sm leading-relaxed">{t(exp.descKey)}</p>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience
