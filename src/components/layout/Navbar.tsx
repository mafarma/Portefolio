import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, Globe, Sun, Moon } from 'lucide-react'

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    
    // Initial Theme Sync
    const savedTheme = localStorage.getItem('theme') || 'dark'
    const isDarkTheme = savedTheme === 'dark'
    setIsDark(isDarkTheme)
    
    if (!isDarkTheme) {
      document.documentElement.classList.add('light')
    } else {
      document.documentElement.classList.remove('light')
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleLanguage = () => {
    const nextLng = i18n.language === 'fr' ? 'en' : 'fr'
    i18n.changeLanguage(nextLng)
  }

  const toggleTheme = () => {
    const nextThemeIsDark = !isDark
    setIsDark(nextThemeIsDark)
    
    if (nextThemeIsDark) {
      document.documentElement.classList.remove('light')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.add('light')
      localStorage.setItem('theme', 'light')
    }
  }

  const navLinks = [
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.experience'), href: '#experience' },
    { name: t('nav.projects'), href: '#projects' },
    { name: t('nav.datalab'), href: '#datalab' },
    { name: t('nav.stack'), href: '#stack' },
    { name: t('nav.contact'), href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'glass py-4 shadow-xl' : 'bg-transparent py-8'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-title font-bold group">
          <span className="text-accent-sun group-hover:text-accent-cyan transition-colors duration-500">AR</span>
          <span className="text-text-primary">.GANSORE</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-text-muted hover:text-accent-cyan transition-all duration-300 font-subtitle text-[11px] uppercase tracking-[0.2em] relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-cyan transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          
          <div className="flex items-center gap-4 pl-6 border-l border-white/10">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-accent-sun/10 hover:text-accent-sun transition-all duration-300"
              title="Toggle Theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-glass-border rounded-xl hover:bg-accent-cyan/10 hover:border-accent-cyan/50 transition-all duration-300"
            >
              <Globe size={14} className="text-accent-cyan" />
              <span className="text-[10px] font-bold uppercase tracking-widest">{i18n.language}</span>
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-3">
          <button onClick={toggleTheme} className="p-2 text-text-muted">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-accent-sun">
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass absolute top-0 left-0 w-full h-screen flex flex-col items-center justify-center space-y-8 animate-in fade-in zoom-in duration-300">
          <button onClick={() => setMobileMenuOpen(false)} className="absolute top-8 right-6 text-accent-sun">
            <X size={32} />
          </button>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-text-primary text-3xl font-title hover:text-accent-sun transition-all"
            >
              {link.name}
            </a>
          ))}
          <div className="flex gap-6 pt-8">
            <button onClick={toggleLanguage} className="text-accent-cyan font-bold uppercase tracking-widest">
              {i18n.language === 'fr' ? 'English' : 'Français'}
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
