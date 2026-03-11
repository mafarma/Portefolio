import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Cpu, Smartphone, Globe, Wrench } from 'lucide-react'

interface SkillCategory {
  title: string
  percentage: number
  skills: string
  icon: React.ReactNode
  color: string
}

const TechStack: React.FC = () => {
  const { t } = useTranslation()

  const skillCategories: SkillCategory[] = [
    {
      title: "IA & DATA SCIENCE",
      percentage: 95,
      skills: "PyTorch · Scikit-learn · Pandas · Jupyter",
      icon: <Cpu size={20} />,
      color: "accent-violet"
    },
    {
      title: "MOBILE DEVELOPMENT",
      percentage: 90,
      skills: "React Native · Flutter · Expo · PocketBase",
      icon: <Smartphone size={20} />,
      color: "accent-cyan"
    },
    {
      title: "WEB FULL-STACK",
      percentage: 88,
      skills: "React · Next.js · Node.js · TypeScript",
      icon: <Globe size={20} />,
      color: "accent-sun"
    },
    {
      title: "DEVOPS & INFRA",
      percentage: 85,
      skills: "Docker · Coolify · Nginx · CI/CD",
      icon: <Wrench size={20} />,
      color: "accent-green"
    }
  ]

  return (
    <section id="stack" className="py-24 bg-bg-primary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl mb-4"
          >
            {t('stack.title')}<span className="text-accent-cyan">{t('stack.accent')}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-text-muted font-subtitle"
          >
            {t('stack.subtitle')}
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-bg-secondary/50 border border-glass-border rounded-xl overflow-hidden"
            >
              <div className="p-1 flex flex-col sm:flex-row sm:items-center justify-between">
                <div className="flex items-center gap-4 px-4 py-3">
                  <div className={`text-${category.color}`}>{category.icon}</div>
                  <div>
                    <h3 className="text-sm font-mono font-bold tracking-widest">{category.title}</h3>
                    <p className="text-[10px] text-text-muted font-mono mt-1">{category.skills}</p>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center gap-4 flex-grow sm:max-w-xs">
                  <div className="flex-grow h-1.5 bg-bg-primary rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${category.percentage}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className={`h-full bg-${category.color}`}
                    />
                  </div>
                  <span className="font-mono text-xs font-bold w-10 text-right">{category.percentage}%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack
