import { useEffect, useRef, useState } from 'react'

const PROJECTS = [
  {
    id: 1,
    title: 'Friday — Voice-Controlled Personal Assistant',
    description: 'AI-powered voice assistant that responds to natural commands. Opens apps, searches the web, reads answers aloud. Includes custom modules for file search, jokes, system monitoring, and Wikipedia Q&A.',
    tags: ['PYTHON', 'SPEECHRECOGNITION', 'PYTTSX3', 'WIKIPEDIA API', 'N8N', 'GROQ API'],
    github: 'https://github.com/JaithraAddepalli',
    live: null,
    bgColor: '#1a237e',
    emoji: '🤖',
    keywords: 'Voice assistant · NLP · Voice recognition',
  },
  {
    id: 2,
    title: 'College Predictor Using Rule-Based Algorithms',
    description: 'Web-based tool that predicts suitable colleges based on entrance rank, caste, and region using conditional filtering logic. Helps students make data-driven admission decisions.',
    tags: ['HTML', 'CSS', 'PYTHON', 'FLASK', 'MYSQL'],
    github: 'https://github.com/JaithraAddepalli',
    live: null,
    bgColor: '#006064',
    emoji: '🏫',
    keywords: 'Rule-Based System · College Admission · Flask Web App',
  },
  {
    id: 3,
    title: 'Employee Salary Prediction System',
    description: 'Built and deployed a regression model to estimate employee salaries based on relevant features. Integrated a Streamlit interface with interactive Plotly visualizations.',
    tags: ['PYTHON', 'SCIKIT-LEARN', 'PANDAS', 'STREAMLIT', 'PLOTLY'],
    github: 'https://github.com/JaithraAddepalli',
    live: null,
    bgColor: '#1b5e20',
    emoji: '💰',
    keywords: 'Regression · Salary Forecasting · Machine Learning',
  },
  {
    id: 4,
    title: 'EV Charging Demand Prediction',
    description: 'Predicts future demand for EV charging stations based on historical data. Output is visualized through interactive Power BI dashboards to support infrastructure planning.',
    tags: ['PYTHON', 'POWER BI', 'TIME SERIES', 'IoT'],
    github: 'https://github.com/JaithraAddepalli',
    live: null,
    bgColor: '#e65100',
    emoji: '⚡',
    keywords: 'EV Analytics · Demand Forecasting · Power BI',
  },
  {
    id: 5,
    title: 'Campus Event Notifier Web App',
    description: 'Real-time web app for students to post and view campus events. Uses Firebase backend with authentication. Students get instant notifications about college events.',
    tags: ['HTML', 'CSS', 'JAVASCRIPT', 'FIREBASE', 'FIRESTORE'],
    github: 'https://github.com/JaithraAddepalli',
    live: null,
    bgColor: '#880e4f',
    emoji: '🔔',
    keywords: 'Event Notifier · Firebase Web App · Real-time Database',
  },
]

function ProjectCard({ project, index, visible }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '16px', overflow: 'hidden',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(40px)',
      transition: `all 0.6s ease ${index * 0.1}s`,
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Banner */}
      <div style={{
        height: '160px',
        background: `linear-gradient(135deg, ${project.bgColor}ee, ${project.bgColor}66)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '3.5rem', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }} />
        <span style={{ position: 'relative', zIndex: 1 }}>{project.emoji}</span>
      </div>

      {/* Content */}
      <div style={{ padding: '1.25rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {project.tags.map(tag => (
            <span key={tag} style={{
              fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.04em',
              padding: '0.2rem 0.55rem', borderRadius: '4px',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-muted)',
            }}>{tag}</span>
          ))}
        </div>

        {/* Title */}
        <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>{project.title}</h3>

        {/* Description */}
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.65, flex: 1 }}>{project.description}</p>

        {/* Keywords */}
        <p style={{ fontSize: '0.75rem', color: 'var(--text-very-faint)', fontStyle: 'italic' }}>{project.keywords}</p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.5rem 1rem', borderRadius: '8px',
              background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
              color: 'var(--text-body)', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
          >
            <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            GitHub
          </a>
          <span style={{
            display: 'flex', alignItems: 'center', gap: '0.4rem',
            padding: '0.5rem 1rem', borderRadius: '8px',
            background: 'linear-gradient(135deg, #0891b2, #06b6d4)',
            color: '#fff', fontSize: '0.82rem', fontWeight: 600, opacity: 0.5, cursor: 'not-allowed',
          }}>
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            Live
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.08 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" ref={ref} style={{ padding: '6rem 2rem', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.6s ease' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#06b6d4', marginBottom: '0.5rem' }}>BROWSE MY RECENT</p>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--text-primary)' }}>Projects</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} visible={visible} />)}
        </div>
      </div>
    </section>
  )
}
