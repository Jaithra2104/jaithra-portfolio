import { useEffect, useRef, useState } from 'react'

const EXPERIENCE = [
  {
    role: 'AI & ML Intern',
    company: 'AICTE · Edunet Foundation (IBM SkillsBuild Program)',
    duration: '18 Jun 2025 – 31 Jul 2025',
    detail: 'Duration: 6 Weeks · Remote',
    internshipId: 'INTERNSHIP_17465167156819baeb7bffe',
    emoji: '🤖',
    accentColor: '#06b6d4',
    accentBg: 'rgba(6,182,212,0.07)',
    accentBorder: 'rgba(6,182,212,0.25)',
    work: [
      'Completed the project "Employee Salary Prediction" using regression models in Python',
      'Deployed the model with Streamlit and visualized insights using Power BI',
      'Participated in mentor-led sessions and technical masterclasses on AI and ML concepts',
    ],
    skills: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit', 'Power BI'],
  },
  {
    role: 'AI & Green Tech Intern',
    company: 'Shell · Edunet Foundation · AICTE (Skills4Future Internship)',
    duration: '15 Jul 2025 – 16 Aug 2025',
    detail: 'Duration: 4 Weeks · Remote',
    internshipId: 'INTERNSHIP_175040797468551b2636342',
    emoji: '🌿',
    accentColor: '#34d399',
    accentBg: 'rgba(52,211,153,0.07)',
    accentBorder: 'rgba(52,211,153,0.25)',
    work: [
      'Worked on a sustainability-focused AI project with guidance from industry experts',
      'Participated in sessions covering model building, evaluation, and optimization',
      'Presented the final project prototype to a panel of professionals during a regional showcase',
    ],
    skills: ['Python', 'Data Preprocessing', 'Model Evaluation', 'Visualization', 'Sustainable AI'],
  },
]

export default function Experience() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="experience" ref={ref} style={{ padding: '6rem 2rem', background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.6s ease' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#06b6d4', marginBottom: '0.5rem' }}>MY WORK EXPERIENCE</p>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--text-primary)' }}>Internships</h2>
        </div>

        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: '24px', top: 0, bottom: 0, width: '1px', background: 'linear-gradient(to bottom, transparent, rgba(6,182,212,0.3), transparent)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {EXPERIENCE.map((exp, i) => (
              <div key={exp.company} style={{
                display: 'flex', alignItems: 'flex-start', gap: '1.5rem',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateX(0)' : 'translateX(-30px)',
                transition: `all 0.6s ease ${i * 0.15}s`,
              }}>
                {/* Dot */}
                <div style={{ flexShrink: 0, paddingTop: '1.6rem' }}>
                  <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: exp.accentBg, border: `2px solid ${exp.accentColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', position: 'relative', zIndex: 1 }}>
                    {exp.emoji}
                  </div>
                </div>

                {/* Card */}
                <div style={{
                  flex: 1, padding: '1.5rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid ${exp.accentBorder}`,
                  borderRadius: '12px', transition: 'all 0.2s ease', position: 'relative', overflow: 'hidden',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = exp.accentBg; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${exp.accentColor}, transparent)` }} />

                  {/* Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.875rem' }}>
                    <div>
                      <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.05rem', color: exp.accentColor, marginBottom: '0.25rem' }}>{exp.role}</h3>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', fontWeight: 600 }}>{exp.company}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-faint)' }}>{exp.duration}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-very-faint)' }}>{exp.detail}</p>
                    </div>
                  </div>

                  {/* ID badge */}
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-very-faint)', marginBottom: '0.875rem', fontFamily: 'monospace' }}>
                    ID: {exp.internshipId}
                  </p>

                  {/* Work */}
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                    {exp.work.map((w, wi) => (
                      <li key={wi} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                        <span style={{ color: exp.accentColor, flexShrink: 0, marginTop: '0.1rem' }}>▸</span>
                        {w}
                      </li>
                    ))}
                  </ul>

                  {/* Skills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {exp.skills.map(s => (
                      <span key={s} style={{
                        fontSize: '0.75rem', fontWeight: 600, padding: '0.2rem 0.65rem',
                        borderRadius: '4px', background: exp.accentBg,
                        border: `1px solid ${exp.accentBorder}`, color: exp.accentColor,
                      }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
