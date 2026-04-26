import { useEffect, useRef, useState } from 'react'

// Devicons CDN base — free, no install needed
const DI = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'

const SKILL_CATEGORIES = [
  {
    id: 'programming',
    label: 'Programming & CS Core',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    skills: [
      { name: 'Python',                    logo: `${DI}/python/python-original.svg` },
      { name: 'Java',                      logo: `${DI}/java/java-original.svg` },
      { name: 'C++',                       logo: `${DI}/cplusplus/cplusplus-original.svg` },
      { name: 'JavaScript (ES6)',           logo: `${DI}/javascript/javascript-original.svg` },
      { name: 'SQL',                       logo: `${DI}/mysql/mysql-original.svg` },
      { name: 'Data Structures & Algorithms', logo: null },
    ],
  },
  {
    id: 'webdev',
    label: 'Full Stack Development',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    skills: [
      { name: 'HTML5 / CSS3',              logo: `${DI}/html5/html5-original.svg` },
      { name: 'Bootstrap',                 logo: `${DI}/bootstrap/bootstrap-original.svg` },
      { name: 'Flask / Django',            logo: `${DI}/flask/flask-original.svg` },
      { name: 'REST API Development',      logo: null },
      { name: 'MySQL / Firebase',          logo: `${DI}/mysql/mysql-original.svg` },
      { name: 'Streamlit',                 logo: null },
    ],
  },
  {
    id: 'aitools',
    label: 'AI/ML & Data Tools',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    skills: [
      { name: 'Scikit-learn',              logo: `${DI}/scikitlearn/scikitlearn-original.svg` },
      { name: 'Pandas / NumPy',            logo: `${DI}/pandas/pandas-original.svg` },
      { name: 'Power BI',                  logo: null },
      { name: 'Matplotlib / Seaborn',      logo: `${DI}/matplotlib/matplotlib-original.svg` },
      { name: 'Time Series Analysis',      logo: null },
      { name: 'OOP / DBMS',               logo: null },
    ],
  },
]

// Fallback icon for skills without a devicon
function FallbackDot() {
  return (
    <span style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--dot-color)', opacity: 0.35, flexShrink: 0, display: 'inline-block' }} />
  )
}

export default function Skills() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref} style={{ padding: '6rem 2rem', background: 'var(--bg-secondary)', transition: 'background 0.35s ease' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.6s ease' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem' }}>WHAT I KNOW</p>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--text-primary)' }}>Skills</h2>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {SKILL_CATEGORIES.map((cat, ci) => (
            <div
              key={cat.id}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '16px', overflow: 'hidden',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.6s ease ${ci * 0.12}s`,
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(6,182,212,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)' }}
            >
              {/* Top gradient bar */}
              <div style={{ height: '3px', background: 'linear-gradient(90deg, #06b6d4, #7c3aed)' }} />

              <div style={{ padding: '1.5rem' }}>
                {/* Card header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1.5rem' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '10px',
                    background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#a78bfa', flexShrink: 0,
                  }}>
                    {cat.icon}
                  </div>
                  <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{cat.label}</h3>
                </div>

                {/* Skills list with logos */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {cat.skills.map(skill => (
                    <div key={skill.name} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      {/* Logo or fallback dot */}
                      {skill.logo ? (
                        <img
                          src={skill.logo}
                          alt={skill.name}
                          width={22}
                          height={22}
                          style={{ flexShrink: 0, objectFit: 'contain' }}
                          onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'inline-block' }}
                        />
                      ) : null}
                      {/* Fallback dot (hidden when img loads, shown on error or no logo) */}
                      <span style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: 'var(--dot-color)', flexShrink: 0,
                        display: skill.logo ? 'none' : 'inline-block',
                      }} />
                      <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-body)' }}>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills */}
        <div style={{
          marginTop: '2rem', padding: '1.5rem 2rem',
          background: 'rgba(6,182,212,0.05)', border: '1px solid rgba(6,182,212,0.15)',
          borderRadius: '16px',
          opacity: visible ? 1 : 0,
          transition: 'all 0.6s ease 0.4s',
        }}>
          <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '1rem' }}>💬 Soft Skills</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {['Team Collaboration', 'Clear Communication', 'Fast Learner', 'Public Speaking', 'Problem Solving', 'Open-minded'].map(s => (
              <span key={s} style={{
                fontSize: '0.82rem', fontWeight: 600, padding: '0.3rem 0.85rem',
                borderRadius: '20px', background: 'rgba(6,182,212,0.1)',
                border: '1px solid rgba(6,182,212,0.25)', color: 'var(--accent)',
              }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
