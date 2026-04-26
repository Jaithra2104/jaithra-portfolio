import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Education', href: 'about' },
  { label: 'Skills', href: 'skills' },
  { label: 'Projects', href: 'projects' },
  { label: 'Contact', href: 'contact' },
]

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function NavBar({ activeSection, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: 'var(--nav-bg)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      padding: '0 2rem',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        {/* Logo */}
        <button
          onClick={() => scrollTo('hero')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.875rem',
            fontWeight: 800,
            color: '#fff',
            letterSpacing: '-0.5px',
            fontFamily: 'Space Grotesk, sans-serif',
          }}>
            JA
          </div>
          <span style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            fontSize: '1.1rem',
            background: 'linear-gradient(90deg, #06b6d4, #22d3ee)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Jaithra Addepalli
          </span>
        </button>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {NAV_LINKS.map(link => {
            const isActive = activeSection === link.href
            return (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                style={{
                  padding: '0.4rem 0.875rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: isActive ? 'rgba(124, 58, 237, 0.25)' : 'transparent',
                  color: isActive ? '#a78bfa' : '#94a3b8',
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 600 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  outline: isActive ? '1px solid rgba(124,58,237,0.4)' : 'none',
                  fontFamily: 'Inter, sans-serif',
                }}
                onMouseEnter={e => { if (!isActive) { e.target.style.color = 'var(--text-primary)'; e.target.style.background = 'rgba(255,255,255,0.06)' } }}
                onMouseLeave={e => { if (!isActive) { e.target.style.color = 'var(--text-muted)'; e.target.style.background = 'transparent' } }}
              >
                {link.label}
              </button>
            )
          })}

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            style={{
              marginLeft: '0.5rem',
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.05)',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
              transition: 'all 0.2s ease',
            }}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </nav>
  )
}
