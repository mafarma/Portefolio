import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ExternalLink, Github, Play, Beaker, Smartphone, Briefcase } from 'lucide-react'

interface Project {
  id: number
  title: string
  category: string
  descriptionKey: string
  tags: string[]
  image: string
  links: { github?: string; demo?: string; playstore?: string }
  lab: 'AI' | 'Mobile' | 'Legacy'
}

const Projects: React.FC = () => {
  const { t } = useTranslation()

  const projects: Project[] = [
    {
      id: 1,
      title: "Prédiction Paludisme",
      category: "AI Research Lab",
      descriptionKey: "experience.exp1.desc",
      tags: ["PyTorch", "Scikit-learn", "Pandas", "Python"],
      image: "/assets/images/projects/malaria/prediction_vs_reel_R2_0.94.png",
      links: { github: "#" },
      lab: 'AI'
    },
    {
      id: 2,
      title: "Aucode.BF",
      category: "Mobile Innovation Lab",
      descriptionKey: "experience.exp2.desc",
      tags: ["React Native", "Expo", "Firebase", "TypeScript"],
      image: "/assets/images/projects/mobile/aucode-bf.jpg",
      links: { playstore: "#", demo: "#" },
      lab: 'Mobile'
    },
    {
      id: 3,
      title: "FasoCouture",
      category: "Mobile Innovation Lab",
      descriptionKey: "experience.exp2.desc",
      tags: ["React Native", "PocketBase", "Zustand"],
      image: "/assets/images/projects/mobile/faso-couture.jpg",
      links: { playstore: "#" },
      lab: 'Mobile'
    },
    {
      id: 4,
      title: "Migration eGESTM",
      category: "Legacy Modernization Lab",
      descriptionKey: "experience.exp3.desc",
      tags: ["React", "Python", "PostgreSQL", "Tailwind"],
      image: "/assets/images/projects/legacy/egestm.jpg",
      links: { github: "#" },
      lab: 'Legacy'
    }
  ]

  return (
    <section id="projects" className="py-24 bg-bg-secondary relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl"
            >
              {t('projects.title')}<span className="text-accent-cyan">{t('projects.accent')}</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-text-muted mt-4 font-subtitle"
            >
              {t('projects.subtitle')}
            </motion.p>
          </div>
          
          <div className="flex gap-4 text-[10px] font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-violet" /> {t('projects.ai')}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-cyan" /> {t('projects.mobile')}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-sun" /> {t('projects.legacy')}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map(project => (
            <div key={project.id} className="glass rounded-2xl overflow-hidden group hover:border-accent-cyan/40 transition-all duration-500">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600x400/0E1620/F97316?text=' + project.title }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-accent-cyan transition-colors">{project.title}</h3>
                <p className="text-text-muted text-sm mb-6 line-clamp-2 font-subtitle">{t(project.descriptionKey)}</p>
                <div className="flex justify-between items-center">
                  <div className="flex gap-4">
                    {project.links.github && <Github size={18} className="text-text-muted hover:text-white cursor-pointer" />}
                    {project.links.playstore && <Play size={18} className="text-text-muted hover:text-accent-green cursor-pointer" />}
                  </div>
                  <button className="text-[10px] font-mono font-bold text-accent-sun uppercase tracking-widest hover:underline">{t('common.details')} →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
