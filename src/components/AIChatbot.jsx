import { useState, useRef, useEffect } from 'react'
import avatarImg from '../assets/avatar.png'

const SUGGESTIONS = [
  { label: 'Education?', section: 'about', reply: "Jaithra is pursuing B.Tech in CSE (AI & ML) at AVNIET, Hyderabad (2024–2027), with a CGPA of 8.2. He also holds a Diploma from CIPET and scored 9.2 GPA in SSC! 🎓" },
  { label: 'Projects?', section: 'projects', reply: "He has built 5 projects: Friday Voice Assistant, College Predictor (Flask+MySQL), Employee Salary Prediction (Streamlit+ML), EV Charging Demand Prediction (Power BI), and Campus Event Notifier (Firebase)! 💡" },
  { label: 'Skills?', section: 'skills', reply: "Jaithra is skilled in Python, Java, C++, JavaScript, HTML/CSS, Flask, MySQL, Firebase, Scikit-learn, Pandas, Power BI, and more. Check the Skills section! ⚡" },
  { label: 'Hire you?', section: 'contact', reply: "He has completed 2 internships (IBM SkillsBuild & Shell/Edunet) and is actively looking for opportunities. Reach out at jaithraaddepalli17@gmail.com or via LinkedIn! 🤝" },
]

export default function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Namaste! I'm Jaithra's AI assistant. How can I help you today?" }
  ])
  const [inputValue, setInputValue] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSuggestion = (s) => {
    setMessages(m => [...m, { from: 'user', text: s.label }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(m => [...m, { from: 'bot', text: s.reply }])
      scrollToSection(s.section)
    }, 800)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return
    const text = inputValue.trim()
    setInputValue('')
    setMessages(m => [...m, { from: 'user', text }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      const lower = text.toLowerCase()
      let reply = "I'm not sure about that! Try asking about Education, Projects, Skills, or hiring Jaithra. 😊"
      if (lower.includes('education') || lower.includes('study') || lower.includes('college')) {
        reply = SUGGESTIONS[0].reply
        scrollToSection('about')
      } else if (lower.includes('project')) {
        reply = SUGGESTIONS[1].reply
        scrollToSection('projects')
      } else if (lower.includes('skill') || lower.includes('tech') || lower.includes('know')) {
        reply = SUGGESTIONS[2].reply
        scrollToSection('skills')
      } else if (lower.includes('hire') || lower.includes('contact') || lower.includes('job') || lower.includes('work')) {
        reply = SUGGESTIONS[3].reply
        scrollToSection('contact')
      }
      setMessages(m => [...m, { from: 'bot', text: reply }])
    }, 900)
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100)
  }, [open])

  return (
    <>
      {/* Chat Window */}
      {open && (
        <div style={{
          position: 'fixed',
          bottom: '80px',
          right: '16px',
          width: '340px',
          borderRadius: '16px',
          overflow: 'hidden',
          zIndex: 200,
          background: '#0f1a2e',
          border: '1px solid rgba(6,182,212,0.2)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 30px rgba(6,182,212,0.06)',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '480px',
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem 1.25rem',
            background: '#0a1424',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ position: 'relative' }}>
                <img
                  src={avatarImg}
                  alt="Jaithra AI"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid rgba(6,182,212,0.4)',
                  }}
                />
              </div>
              <div>
                <p style={{
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  color: '#06b6d4',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}>
                  Jaithra's Assistant
                </p>
                <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Personal AI</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#64748b',
                cursor: 'pointer',
                fontSize: '1.1rem',
                lineHeight: 1,
                padding: '4px',
              }}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(6,182,212,0.2) transparent',
          }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div style={{
                  maxWidth: '82%',
                  padding: '0.6rem 0.9rem',
                  borderRadius: msg.from === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                  background: msg.from === 'user' ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.05)',
                  border: msg.from === 'user' ? '1px solid rgba(6,182,212,0.35)' : '1px solid rgba(255,255,255,0.07)',
                  color: msg.from === 'user' ? '#cffafe' : '#cbd5e1',
                  fontSize: '0.85rem',
                  lineHeight: 1.55,
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {typing && (
              <div style={{ display: 'flex', gap: '5px', padding: '0.5rem 0.75rem', alignItems: 'center' }}>
                {[0,1,2].map(i => (
                  <div key={i} style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: '#06b6d4',
                    opacity: 0.7,
                    animation: `bounce 0.6s ease ${i * 0.15}s infinite alternate`,
                  }} />
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestion chips */}
          <div style={{
            padding: '0 1rem 0.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}>
            {SUGGESTIONS.map(s => (
              <button
                key={s.label}
                onClick={() => handleSuggestion(s)}
                style={{
                  padding: '0.3rem 0.75rem',
                  borderRadius: '20px',
                  background: 'transparent',
                  border: '1px solid rgba(6,182,212,0.35)',
                  color: '#22d3ee',
                  fontSize: '0.78rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(6,182,212,0.12)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              gap: '0',
              padding: '0.75rem',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              background: '#0a1424',
            }}
          >
            <input
              ref={inputRef}
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              placeholder="Ask..."
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRight: 'none',
                borderRadius: '10px 0 0 10px',
                padding: '0.55rem 0.875rem',
                color: '#e2e8f0',
                fontSize: '0.875rem',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                padding: '0.55rem 0.875rem',
                background: 'linear-gradient(135deg, #0891b2, #06b6d4)',
                border: 'none',
                borderRadius: '0 10px 10px 0',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating button */}
      <div style={{
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
      }}>
        {!open && (
          <span style={{
            fontSize: '0.85rem',
            fontWeight: 600,
            color: '#e2e8f0',
            background: 'rgba(15,26,46,0.9)',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '0.4rem 0.875rem',
            borderRadius: '20px',
            backdropFilter: 'blur(8px)',
          }}>
            Ask Jaithra
          </span>
        )}
        <button
          onClick={() => setOpen(o => !o)}
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: '#0f1a2e',
            border: '2px solid rgba(6,182,212,0.4)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4), 0 0 15px rgba(6,182,212,0.15)',
            transition: 'all 0.2s ease',
            padding: 0,
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(6,182,212,0.7)'; e.currentTarget.style.boxShadow = '0 4px 25px rgba(6,182,212,0.3)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(6,182,212,0.4)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4), 0 0 15px rgba(6,182,212,0.15)' }}
          aria-label="Open AI Chat"
        >
          <img
            src={avatarImg}
            alt="AI Chat"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
          />
        </button>
      </div>

      {/* Bounce animation */}
      <style>{`
        @keyframes bounce {
          from { transform: translateY(0); }
          to { transform: translateY(-5px); }
        }
      `}</style>
    </>
  )
}
