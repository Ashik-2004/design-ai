import { useState, useEffect } from 'react'

export default function Header() {
  const [key, setKey] = useState('')
  const [hasKey, setHasKey] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('groq_key') || ''
    setKey(stored)
    setHasKey(!!stored)
  }, [])

  const handleKeyChange = (e) => {
    const val = e.target.value
    setKey(val)
    setHasKey(!!val.trim())
    localStorage.setItem('groq_key', val)
  }

  return (
    <header style={{
      background: 'rgba(5,5,8,0.8)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      padding: '0 40px',
      height: '60px',
      position: 'sticky',
      top: 0,
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      zIndex: 50,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      {/* Logo */}
      <div style={{
        fontFamily: "'Inter', sans-serif",
        fontWeight: 800,
        fontSize: '1.15rem',
        letterSpacing: '-0.04em',
        background: 'linear-gradient(135deg, #A78BFA, #7C3AED)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        userSelect: 'none',
      }}>
        VibePrompt ✦
      </div>

      {/* API Key input */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ position: 'relative' }}>
          <input
            type="password"
            value={key}
            onChange={handleKeyChange}
            placeholder="Groq API key..."
            style={{
              width: '220px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '8px',
              padding: '7px 14px',
              color: '#F9FAFB',
              fontSize: '0.8rem',
              outline: 'none',
              fontFamily: "'Inter', sans-serif",
              transition: 'border-color 0.2s',
            }}
            onFocus={e => { e.target.style.borderColor = 'rgba(124,58,237,0.4)' }}
            onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.07)' }}
          />
        </div>
        {hasKey ? (
          <span style={{
            background: 'rgba(16,185,129,0.1)',
            border: '1px solid rgba(16,185,129,0.25)',
            color: '#10B981',
            padding: '4px 12px',
            borderRadius: '999px',
            fontSize: '0.7rem',
            fontWeight: 600,
            fontFamily: "'Inter', sans-serif",
            whiteSpace: 'nowrap',
            letterSpacing: '0.02em',
          }}>
            ✓ Connected
          </span>
        ) : (
          <span style={{
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.25)',
            color: '#EF4444',
            padding: '4px 12px',
            borderRadius: '999px',
            fontSize: '0.7rem',
            fontWeight: 600,
            fontFamily: "'Inter', sans-serif",
            whiteSpace: 'nowrap',
            letterSpacing: '0.02em',
          }}>
            ✗ No Key
          </span>
        )}
        <a
          href="https://console.groq.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: '0.7rem',
            color: '#6B7280',
            textDecoration: 'none',
            fontFamily: "'Inter', sans-serif",
            transition: 'color 0.2s',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = '#9CA3AF' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#6B7280' }}
        >
          Get free key →
        </a>
      </div>
    </header>
  )
}
