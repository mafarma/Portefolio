import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import DataLab from './components/sections/DataLab'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import TechStack from './components/sections/TechStack'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import CustomCursor from './components/layout/CustomCursor'

function App() {
  const { t } = useTranslation()

  return (
    <Router>
      <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-accent-sun selection:text-white flex flex-col relative">
        {/* Surprise Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="blob animate-blob -top-24 -left-24" />
          <div className="blob blob-sun animate-blob animation-delay-2000 top-1/2 -right-24" />
          <div className="blob animate-blob animation-delay-4000 -bottom-24 left-1/3" />
        </div>

        <CustomCursor />
        <Navbar />
        <main className="flex-grow relative z-10">
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <About />
                <DataLab />
                <Experience />
                <Projects />
                <TechStack />
                <Contact />
              </>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
