import { useEffect, useRef, useState } from 'react'

const CONTACT_LINKS = [
  {
    label: 'Email',
    href: 'mailto:jaithraaddepalli17@gmail.com',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/jaithra-addepalli',
    icon: (
      <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Phone',
    href: 'tel:+917702239591',
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <section id="contact" ref={ref} style={{ padding: '6rem 2rem 5rem', background: 'var(--footer-bg)', textAlign: 'center' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ marginBottom: '3rem', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.6s ease' }}>
            <p style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#06b6d4', marginBottom: '0.5rem' }}>GET IN TOUCH</p>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem' }}>Contact Me</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-faint)' }}>📍 Hyderabad, Telangana &nbsp;·&nbsp; 📞 +91-7702239591</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.6s ease 0.15s' }}>
            {CONTACT_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.label}
                style={{
                  width: '60px', height: '60px', borderRadius: '50%',
                  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
                  color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  textDecoration: 'none', transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(6,182,212,0.15)'; e.currentTarget.style.borderColor = 'rgba(6,182,212,0.5)'; e.currentTarget.style.color = '#22d3ee'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(6,182,212,0.2)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: 'var(--footer-bg)', position: 'relative', overflow: 'hidden' }}>
        {/* Gradient top line */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #06b6d4, #7c3aed, transparent)' }} />

        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 2rem 2rem', textAlign: 'center' }}>
          {/* Name */}
          <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, fontSize: '1.3rem', background: 'linear-gradient(90deg, #06b6d4, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '0.75rem' }}>
            Jaithra Srivaatsava Addepalli
          </p>

          {/* Quote */}
          <p style={{ fontSize: '0.9rem', color: 'var(--text-very-faint)', fontStyle: 'italic', marginBottom: '0.4rem' }}>
            "The best way to predict the future is to build it."
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-very-faint)', marginBottom: '2rem' }}>— Alan Kay</p>

          {/* Quick links */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            {[
              { label: 'GitHub', href: 'https://github.com/JaithraAddepalli' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/jaithra-addepalli' },
              { label: 'LeetCode', href: 'https://leetcode.com/Jaithraaddepalli' },
              { label: 'Kaggle', href: 'https://kaggle.com/jaithra-addepalli' },
              { label: 'Email', href: 'mailto:jaithraaddepalli17@gmail.com' },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: '0.82rem', color: 'var(--text-faint)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s ease' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#22d3ee' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#64748b' }}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)', marginBottom: '1.25rem' }} />

          {/* Copyright */}
          <p style={{ fontSize: '0.78rem', color: 'var(--text-very-faint)' }}>
            © 2025 Jaithra Srivaatsava Addepalli · Designed & built with ❤️ · Hyderabad, India
          </p>
        </div>
      </footer>
    </>
  )
}
