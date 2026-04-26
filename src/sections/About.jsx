import { useEffect, useRef, useState } from 'react'

const EDUCATION = [
  {
    year: '2024 — 2027',
    degree: 'B.Tech in Computer Science Engineering (AI & ML)',
    institution: 'AVN Institute of Engineering & Technology (AVNIET), Hyderabad',
    detail: 'CGPA: 8.2 / 10',
  },
  {
    year: '2021 — 2023',
    degree: 'Diploma in Plastic Processing Technology',
    institution: 'Central Institute of Petrochemicals Engineering & Technology (CIPET), Vijayawada',
    detail: 'Percentage: 75%',
  },
  {
    year: '2023',
    degree: 'Intermediate (Open Schooling)',
    institution: 'NKR Junior College, Repalle',
    detail: 'Percentage: 79%',
  },
  {
    year: '2021',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Municipal High School, Repalle',
    detail: 'GPA: 9.2 / 10',
  },
]

export default function About() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" ref={ref} style={{ padding: '6rem 2rem', background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center', marginBottom: '3.5rem',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.6s ease',
        }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#06b6d4', marginBottom: '0.5rem' }}>
            GET TO KNOW MORE
          </p>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--text-primary)' }}>
            Education
          </h2>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', left: '24px', top: 0, bottom: 0, width: '1px',
            background: 'linear-gradient(to bottom, transparent, rgba(6,182,212,0.3), transparent)',
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {EDUCATION.map((ed, i) => (
              <div key={ed.degree} style={{
                display: 'flex', alignItems: 'flex-start', gap: '1.5rem',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.6s ease ${i * 0.12}s`,
              }}>
                {/* Dot */}
                <div style={{ flexShrink: 0, paddingTop: '1.75rem' }}>
                  <div style={{
                    width: '20px', height: '20px', borderRadius: '50%',
                    border: '2px solid #06b6d4', background: 'var(--bg-primary)',
                    position: 'relative', zIndex: 1,
                  }} />
                </div>

                {/* Card */}
                <div style={{
                  flex: 1, padding: '1.25rem 1.5rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '12px', transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(6,182,212,0.25)'; e.currentTarget.style.background = 'rgba(6,182,212,0.04)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
                >
                  <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#06b6d4', marginBottom: '0.3rem' }}>{ed.year}</p>
                  <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>{ed.degree}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>{ed.institution}</p>
                  <p style={{ fontSize: '0.8rem', color: '#06b6d4', fontWeight: 600 }}>{ed.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
