import { useEffect, useRef, useState } from 'react'

const MINDSET_ITEMS = [
  { icon: '🧩', label: 'Problem Decomposition', desc: 'Break complex problems into modular, solvable pieces' },
  { icon: '⚡', label: 'Algorithmic Thinking', desc: 'Efficient solutions with focus on time & space complexity' },
  { icon: '🔄', label: 'Iterative Refinement', desc: 'Build, test, measure, improve — continuous feedback loops' },
  { icon: '📐', label: 'Systems Thinking', desc: 'See how components interact and design with scale in mind' },
]

const WHAT_I_BUILD = [
  { icon: '🤖', label: 'AI / ML Systems', desc: 'Voice assistants, regression models, ML pipelines with Scikit-learn & Streamlit' },
  { icon: '🌐', label: 'Web Applications', desc: 'Full-stack apps using HTML/CSS, Flask, Python, MySQL and Firebase' },
  { icon: '📊', label: 'Data Solutions', desc: 'Analytics dashboards, Power BI reports, Plotly visualizations' },
  { icon: '🔌', label: 'Real-time Apps', desc: 'Firebase-backed web apps with auth, Firestore, and event-driven features' },
]

function MiniCard({ icon, label, desc, visible, delay }) {
  return (
    <div style={{
      padding: '1.1rem',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '12px',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(20px)',
      transition: `all 0.5s ease ${delay}s`,
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(6,182,212,0.25)'; e.currentTarget.style.background = 'rgba(6,182,212,0.04)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.transform = 'translateY(0)' }}
    >
      <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{icon}</div>
      <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-body)', marginBottom: '0.3rem' }}>{label}</h4>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-faint)', lineHeight: 1.5 }}>{desc}</p>
    </div>
  )
}

export default function ProblemSolving() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      id="mindset"
      ref={ref}
      style={{ padding: '6rem 2rem', background: 'var(--bg-secondary)' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '3.5rem',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.6s ease',
        }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#06b6d4', marginBottom: '0.5rem' }}>
            THE ENGINEER'S MINDSET
          </p>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800, color: 'var(--text-primary)' }}>
            How I Think & What I Build
          </h2>
        </div>

        {/* Two columns */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '3rem' }}>
          {/* Problem Solving */}
          <div>
            <h3 style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1.1rem',
              fontWeight: 700,
              color: 'var(--text-body)',
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              opacity: visible ? 1 : 0,
              transition: 'all 0.5s ease 0.1s',
            }}>
              🧠 Problem Solving Mindset
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
              {MINDSET_ITEMS.map((item, i) => (
                <MiniCard key={item.label} {...item} visible={visible} delay={0.15 + i * 0.08} />
              ))}
            </div>
          </div>

          {/* What I Build */}
          <div>
            <h3 style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '1.1rem',
              fontWeight: 700,
              color: 'var(--text-body)',
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              opacity: visible ? 1 : 0,
              transition: 'all 0.5s ease 0.1s',
            }}>
              🔧 What I Build
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
              {WHAT_I_BUILD.map((item, i) => (
                <MiniCard key={item.label} {...item} visible={visible} delay={0.2 + i * 0.08} />
              ))}
            </div>
          </div>
        </div>

        {/* DSA Banner */}
        <div style={{
          marginTop: '3rem',
          padding: '1.5rem 2rem',
          background: 'rgba(124,58,237,0.07)',
          border: '1px solid rgba(124,58,237,0.2)',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem',
          flexWrap: 'wrap',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.5s ease 0.55s',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
            background: 'linear-gradient(90deg, #7c3aed, #06b6d4, transparent)',
          }} />
          <div style={{ fontSize: '2.5rem', flexShrink: 0 }}>⚔️</div>
          <div>
            <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.05rem', color: '#a78bfa', marginBottom: '0.4rem' }}>
              DSA & Competitive Thinking
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Actively practise Data Structures & Algorithms on LeetCode and GeeksForGeeks.
              Strong foundation in arrays, trees, graphs, dynamic programming, and sorting —
              applied to real engineering solutions, not just interviews.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
