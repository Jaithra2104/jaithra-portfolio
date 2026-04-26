import { useEffect, useRef, useState } from 'react'

const BASE = 'https://github.com/Jaithra2104/certificates/blob/main/'

// Simple Icons CDN — free, no auth needed
const SI = (slug) => `https://cdn.simpleicons.org/${slug}`

const CERTS = [
  {
    name: 'Data Science & Analytics',
    issuer: 'HP Foundation',
    logo: SI('hp'),
    logoFilter: 'invert(1)',
    accentColor: '#06b6d4',
    accentBorder: 'rgba(6,182,212,0.25)',
    link: BASE + 'data%20science%20and%20analytics%20with%20hp%20life.pdf',
  },
  {
    name: 'AI for Beginners',
    issuer: 'HP Foundation',
    logo: SI('hp'),
    logoFilter: 'invert(1)',
    accentColor: '#818cf8',
    accentBorder: 'rgba(129,140,248,0.25)',
    link: BASE + 'AI%20for%20biginers.pdf',
  },
  {
    name: 'Data Analysis with Python',
    issuer: 'IBM Cognitive Class',
    logo: SI('ibm'),
    logoFilter: 'invert(65%) sepia(100%) saturate(500%) hue-rotate(180deg)',
    accentColor: '#34d399',
    accentBorder: 'rgba(52,211,153,0.25)',
    link: BASE + 'data%20analysis%20with%20python.pdf',
  },
  {
    name: 'Machine Learning with Python',
    issuer: 'IBM Cognitive Class',
    logo: SI('ibm'),
    logoFilter: 'invert(65%) sepia(100%) saturate(500%) hue-rotate(180deg)',
    accentColor: '#38bdf8',
    accentBorder: 'rgba(56,189,248,0.25)',
    link: BASE + 'machine%20learning%20with%20Cognitive%20Class.pdf',
  },
  {
    name: 'AI Fundamentals',
    issuer: 'IBM SkillsBuild',
    logo: SI('ibm'),
    logoFilter: 'invert(65%) sepia(100%) saturate(500%) hue-rotate(180deg)',
    accentColor: '#a78bfa',
    accentBorder: 'rgba(167,139,250,0.25)',
    link: BASE + 'AI%20Fundamentals.pdf',
  },
  {
    name: 'Machine Learning with Python',
    issuer: 'IBM Foundation',
    logo: SI('ibm'),
    logoFilter: 'invert(65%) sepia(100%) saturate(500%) hue-rotate(180deg)',
    accentColor: '#fbbf24',
    accentBorder: 'rgba(251,191,36,0.25)',
    link: BASE + 'Machine%20Learning%20with%20Python.pdf',
  },
  {
    name: 'Power BI Workshop',
    issuer: 'Office Masters',
    logo: SI('powerbi'),
    logoFilter: 'none',
    accentColor: '#f472b6',
    accentBorder: 'rgba(244,114,182,0.25)',
    link: BASE + 'powerbi%20with%20Office%20Master.pdf',
  },
  {
    name: 'GenAI Powered Data Analytics Simulation',
    issuer: 'TATA',
    logo: SI('tata'),
    logoFilter: 'invert(1)',
    accentColor: '#4ade80',
    accentBorder: 'rgba(74,222,128,0.25)',
    link: BASE + 'data%20analytics(Tata%20Job%20Simulation).pdf',
  },
  {
    name: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    logo: SI('deloitte'),
    logoFilter: 'invert(1)',
    accentColor: '#fb923c',
    accentBorder: 'rgba(251,146,60,0.25)',
    link: BASE + 'data%20analytics(deloitte).pdf',
  },
]


function CompanyLogo({ logo, logoFilter, accentColor, accentBorder, name }) {
  const [failed, setFailed] = useState(false)
  return (
    <div style={{
      width: '44px', height: '44px', borderRadius: '10px',
      background: 'rgba(255,255,255,0.06)',
      border: `1px solid ${accentBorder}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', flexShrink: 0,
    }}>
      {!failed ? (
        <img
          src={logo}
          alt={name}
          width={26}
          height={26}
          style={{ objectFit: 'contain', filter: logoFilter || 'none' }}
          onError={() => setFailed(true)}
        />
      ) : (
        /* Fallback: colored dot */
        <span style={{
          width: '12px', height: '12px', borderRadius: '50%',
          background: accentColor, display: 'block',
        }} />
      )}
    </div>
  )
}

export default function Certifications() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="certifications" ref={ref} style={{ padding: '6rem 2rem', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.6s ease' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#06b6d4', marginBottom: '0.5rem' }}>WHAT I'VE EARNED</p>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--text-primary)' }}>Certifications</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {CERTS.map((cert, i) => (
            <div
              key={cert.name + cert.issuer}
              style={{
                padding: '1.25rem 1.5rem',
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${cert.accentBorder}`,
                borderRadius: '12px',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(25px)',
                transition: `all 0.5s ease ${i * 0.06}s`,
                position: 'relative', overflow: 'hidden',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.3)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              {/* Top accent bar */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${cert.accentColor}, transparent)` }} />

              {/* Top row: company logo only */}
              <div style={{ marginBottom: '0.875rem' }}>
                <CompanyLogo
                  logo={cert.logo}
                  logoFilter={cert.logoFilter}
                  accentColor={cert.accentColor}
                  accentBorder={cert.accentBorder}
                  name={cert.issuer}
                />
              </div>

              {/* Name & issuer */}
              <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-body)', lineHeight: 1.35, marginBottom: '0.3rem' }}>{cert.name}</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-faint)', marginBottom: '1rem' }}>{cert.issuer}</p>

              {/* View button */}
              {cert.link ? (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                    fontSize: '0.78rem', fontWeight: 700,
                    color: cert.accentColor,
                    border: `1px solid ${cert.accentBorder}`,
                    background: `${cert.accentColor}12`,
                    padding: '0.3rem 0.85rem', borderRadius: '6px',
                    textDecoration: 'none', transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = `${cert.accentColor}25` }}
                  onMouseLeave={e => { e.currentTarget.style.background = `${cert.accentColor}12` }}
                >
                  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  View Certificate
                </a>
              ) : (
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                  fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-very-faint)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  background: 'rgba(255,255,255,0.03)',
                  padding: '0.3rem 0.85rem', borderRadius: '6px',
                  cursor: 'not-allowed',
                }}>
                  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Coming Soon
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
