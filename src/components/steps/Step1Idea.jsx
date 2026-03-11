import { useState, useRef, useEffect } from 'react'

const EXAMPLE_CHIPS = [
  'Bill splitting app',
  'Freelancer invoice tool',
  'Habit tracker with streaks',
  'Recipe sharing community',
  'Local event finder',
  'AI journal app',
]

export default function Step1Idea({ onComplete }) {
  const [text, setText] = useState('')
  const textareaRef = useRef(null)

  useEffect(() => {
    const ta = textareaRef.current
    if (ta) {
      ta.style.height = 'auto'
      ta.style.height = Math.max(140, ta.scrollHeight) + 'px'
    }
  }, [text])

  return (
    <div>
      <h2 style={{
        fontFamily: "'Inter', sans-serif",
        fontWeight: 700,
        fontSize: '1.3rem',
        color: '#F9FAFB',
        marginBottom: '6px',
        letterSpacing: '-0.025em',
      }}>
        What do you want to build?
      </h2>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        color: '#9CA3AF',
        marginBottom: '20px',
        fontSize: '0.875rem',
        fontWeight: 400,
      }}>
        Describe your app idea in plain English
      </p>

      {/* Textarea */}
      <div style={{ position: 'relative' }}>
        <textarea
          ref={textareaRef}
          className="vp-textarea"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="e.g. An app where freelancers can track time, send invoices, and get paid online"
          style={{ minHeight: '140px', fontSize: '0.95rem' }}
        />
        <span style={{
          position: 'absolute',
          bottom: '12px',
          right: '16px',
          fontSize: '0.68rem',
          color: '#6B7280',
          fontFamily: "'Inter', sans-serif",
          pointerEvents: 'none',
        }}>
          {text.length} chars
        </span>
      </div>

      {/* Example Chips */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginTop: '14px',
        marginBottom: '4px',
        alignItems: 'center',
      }}>
        <span style={{
          fontSize: '0.68rem',
          color: '#6B7280',
          fontFamily: "'Inter', sans-serif",
          fontWeight: 500,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}>
          Try:
        </span>
        {EXAMPLE_CHIPS.map(chip => (
          <button
            key={chip}
            onClick={() => setText(chip)}
            style={{
              background: 'rgba(255,255,255,0.035)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '999px',
              padding: '5px 14px',
              fontSize: '0.77rem',
              color: '#9CA3AF',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(124,58,237,0.35)'
              e.currentTarget.style.color = '#E5E7EB'
              e.currentTarget.style.background = 'rgba(124,58,237,0.08)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
              e.currentTarget.style.color = '#9CA3AF'
              e.currentTarget.style.background = 'rgba(255,255,255,0.035)'
            }}
          >
            {chip}
          </button>
        ))}
      </div>

      <button
        className="btn-gradient"
        onClick={() => onComplete(text.trim())}
        disabled={!text.trim()}
        style={{ marginTop: '22px', width: '100%', height: '52px', fontSize: '0.95rem' }}
      >
        ✦ Analyse My Idea →
      </button>
    </div>
  )
}
