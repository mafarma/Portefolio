import React, { Suspense } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Mail, Send, Linkedin, Github, Phone, MapPin, Loader2 } from 'lucide-react'
import ContactScene from '../data-viz/ContactScene'

const Contact: React.FC = () => {
  const { t } = useTranslation()

  return (
    <section id="contact" className="py-24 bg-bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl mb-4 font-title"
            >
              {t('contact.title')}<span className="text-accent-sun">{t('contact.accent')}</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-text-muted font-subtitle text-lg"
            >
              {t('contact.subtitle')}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side: 3D Scene & Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-accent-sun/5 blur-[100px] rounded-full pointer-events-none" />
              
              <div className="mb-8 bg-bg-primary/30 rounded-3xl border border-glass-border overflow-hidden">
                <Suspense fallback={
                  <div className="w-full h-[400px] flex items-center justify-center text-accent-sun">
                    <Loader2 className="animate-spin" size={32} />
                  </div>
                }>
                  <ContactScene />
                </Suspense>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-accent-sun/10 flex items-center justify-center text-accent-sun group-hover:scale-110 transition-transform duration-500">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono text-text-muted uppercase tracking-widest mb-1">Email</h4>
                    <a href="mailto:assiya.dev@gmail.com" className="text-lg hover:text-accent-sun transition-colors underline decoration-accent-sun/30 underline-offset-4">
                      assiya.dev@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan group-hover:scale-110 transition-transform duration-500">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono text-text-muted uppercase tracking-widest mb-1">{t('contact.phone')}</h4>
                    <a href="https://wa.me/22662685612" target="_blank" rel="noopener noreferrer" className="text-lg hover:text-accent-cyan transition-colors underline decoration-accent-cyan/30 underline-offset-4 font-mono">
                      (+226) 62 68 56 12
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-accent-violet/10 flex items-center justify-center text-accent-violet group-hover:scale-110 transition-transform duration-500">
                    <Linkedin size={24} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-mono text-text-muted uppercase tracking-widest mb-1">LinkedIn</h4>
                    <a href="https://www.linkedin.com/in/abdoul-razak-393a25148" target="_blank" rel="noopener noreferrer" className="text-lg hover:text-accent-violet transition-colors underline decoration-accent-violet/30 underline-offset-4">
                      Abdoul Razak GANSORE
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form className="glass p-10 rounded-[2.5rem] space-y-6 relative border-white/5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono text-text-muted uppercase mb-3 ml-1 tracking-widest">{t('common.name_label')}</label>
                    <input 
                      type="text" 
                      className="w-full bg-bg-primary/50 border border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent-sun transition-all text-sm placeholder:text-text-muted/30" 
                      placeholder={t('common.name_placeholder')} 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-text-muted uppercase mb-3 ml-1 tracking-widest">{t('common.email_label')}</label>
                    <input 
                      type="email" 
                      className="w-full bg-bg-primary/50 border border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent-sun transition-all text-sm placeholder:text-text-muted/30" 
                      placeholder={t('common.email_placeholder')} 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-text-muted uppercase mb-3 ml-1 tracking-widest">{t('common.message_label')}</label>
                  <textarea 
                    rows={5} 
                    className="w-full bg-bg-primary/50 border border-white/5 rounded-2xl px-5 py-4 focus:outline-none focus:border-accent-sun transition-all text-sm resize-none placeholder:text-text-muted/30" 
                    placeholder={t('common.message_placeholder')} 
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full py-5 bg-gradient-to-r from-accent-sun to-orange-600 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-[0_10px_30px_rgba(249,115,22,0.3)] active:scale-[0.98]"
                >
                  {t('common.send')} <Send size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
