import React from 'react'
import { Github, Linkedin, Mail, Calendar } from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-bg-primary border-t border-glass-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <h3 className="text-xl font-title font-bold mb-2">
              <span className="text-accent-sun">AR</span>.GANSORE
            </h3>
            <p className="text-text-muted text-sm font-subtitle max-w-xs">
              Ingénieur IA & Data Scientist spécialisé dans la santé et le développement mobile.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="https://github.com/mafarma" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 hover:bg-accent-cyan/10 hover:text-accent-cyan transition-all duration-300">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/abdoul-razak-393a25148" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 hover:bg-accent-cyan/10 hover:text-accent-cyan transition-all duration-300">
              <Linkedin size={20} />
            </a>
            <a href="mailto:contact@razakgansore.tech" className="p-3 rounded-xl bg-white/5 hover:bg-accent-cyan/10 hover:text-accent-cyan transition-all duration-300">
              <Mail size={20} />
            </a>
            <a href="#" className="p-3 rounded-xl bg-white/5 hover:bg-accent-cyan/10 hover:text-accent-cyan transition-all duration-300">
              <Calendar size={20} />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted font-mono">
          <p>© 2025 Abdoul Razak GANSORE — Made with ❤️ in Ouagadougou</p>
          <p className="italic text-accent-sun/60">"An b'a kɛ ni hakili ye" (Faisons-le avec intelligence)</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
