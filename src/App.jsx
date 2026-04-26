import { useState, useEffect } from 'react'
import NavBar from './components/NavBar'
import CustomCursor from './components/CustomCursor'
import AIChatbot from './components/AIChatbot'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Certifications from './sections/Certifications'
import ProblemSolving from './sections/ProblemSolving'
import Contact from './sections/Contact'

const SECTIONS = ['hero', 'about', 'skills', 'projects', 'experience', 'certifications', 'mindset', 'contact']

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [theme, setTheme] = useState('dark')

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark'
      // Apply directly on html element so CSS variables cascade everywhere
      document.documentElement.setAttribute('data-theme', next)
      return next
    })
  }

  // Set initial theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark')
  }, [])

  useEffect(() => {
    const observers = []
    SECTIONS.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { threshold: 0.4 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-body)' }}>
      <CustomCursor />
      <NavBar activeSection={activeSection} theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero theme={theme} />
        <About theme={theme} />
        <Skills theme={theme} />
        <Projects theme={theme} />
        <Experience theme={theme} />
        <Certifications theme={theme} />
        <ProblemSolving theme={theme} />
        <Contact theme={theme} />
      </main>

      <AIChatbot />
    </div>
  )
}
