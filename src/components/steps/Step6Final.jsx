import { useState, useEffect } from 'react'
import { callGroq } from '../../utils/callGroq'
import { useToast } from '../../context/ToastContext'

const SYSTEM_PROMPT = `You are a world-class prompt engineer for AI coding tools like Lovable, Bolt, and v0.dev. Combine the full product specification into ONE perfectly structured build prompt that an AI coding tool can use to build the entire app with zero follow-up questions needed.

Use these exact section headers in order:
# App Overview
# Target Users
# Pages and Screens
# Core Features
# Tech Stack
# Design System
# Data Models
# Authentication Flow
# Responsive and Accessibility
# Implementation Notes

Rules:
- Use real hex color values everywhere
- Name exact fonts with weights
- Describe every page and component in detail
- List every feature with full description
- Specify exact tech versions where possible
- Be extremely specific, leave nothing vague
Output ONLY the final prompt.
No intro sentence. No explanation. Just the prompt.`

export default function Step6Final({ idea, prd, style, color, options, onRestart }) {
  const { showToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [prompt, setPrompt]   = useState('')
  const [copied, setCopied]   = useState(false)
  const [error, setError]     = useState(null)

  useEffect(() => {
    const generate = async () => {
      const userPrompt = `App idea: ${idea}
App name: ${prd.appName}
Tagline: ${prd.tagline}
Problem: ${prd.problemStatement}
Target users: ${JSON.stringify(prd.targetUsers)}
Core features: ${JSON.stringify(prd.coreFeatures)}
Pages: ${JSON.stringify(prd.pages)}
User flow: ${prd.userFlow?.join(' → ')}
Data models: ${JSON.stringify(prd.dataModels)}
Tech stack: ${JSON.stringify(prd.techStack)}
Design style: ${style.name} — ${style.fullGuide}
Color palette: ${color.name} — ${color.hexValues}
Output format: ${options.format}
Features ON: ${options.toggles.join(', ')}
Extra notes: ${options.notes}`

      try {
        const result = await callGroq(SYSTEM_PROMPT, userPrompt)
        setPrompt(result)
        showToast('⚡ Final prompt ready!', 'success')

        try {
          const history = JSON.parse(localStorage.getItem('vibeprompt_history') || '[]')
          history.unshift({
            id: Date.now(),
            appName: prd.appName,
            idea,
            style: style.name,
            color: color.name,
            prompt: result,
            timestamp: new Date().toISOString(),
          })
          localStorage.setItem('vibeprompt_history', JSON.stringify(history.slice(0, 8)))
        } catch {}
      } catch (err) {
        if (err.status === 429) showToast('⚠ Rate limited — wait 10s', 'warning')
        else if (err.status === 401) showToast('✗ Invalid API key', 'error')
        else showToast('✗ Something went wrong', 'error')
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    generate()
  }, [])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    showToast('✓ Copied to clipboard!', 'info')
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center' }}>
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: '2px solid rgba(124,58,237,0.2)',
          borderTop: '2px solid #7C3AED',
          margin: '0 auto 20px',
          animation: 'spin 1s linear infinite',
          boxShadow: '0 0 16px rgba(124,58,237,0.2)',
        }} />
        <h3 style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 700,
          fontSize: '1.05rem',
          color: '#F9FAFB',
          marginBottom: '8px',
          letterSpacing: '-0.02em',
        }}>
          Building your complete prompt...
        </h3>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          color: '#9CA3AF',
          fontSize: '0.83rem',
          marginBottom: '4px',
        }}>
          Combining PRD + design + tech stack...
        </p>
        <p style={{ fontFamily: "'Inter', sans-serif", color: '#6B7280', fontSize: '0.75rem' }}>
          ~10 seconds
        </p>
      </div>
    )
  }

  if (error && !prompt) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0' }}>
        <div style={{ fontSize: '2rem', marginBottom: '12px' }}>⚠️</div>
        <p style={{ color: '#EF4444', fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>{error}</p>
        <button
          className="btn-gradient"
          onClick={onRestart}
          style={{ marginTop: '20px', padding: '12px 24px', borderRadius: '12px', fontSize: '0.9rem' }}
        >
          ↺ Start Over
        </button>
      </div>
    )
  }

  const wordCount = prompt.split(/\s+/).filter(Boolean).length
  const charCount = prompt.length

  return (
    <div>
      {/* Stats Row */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {[
          `📄 ${wordCount} words`,
          `✦ ${charCount} chars`,
          '⚡ Ready to paste',
        ].map(stat => (
          <span key={stat} style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '999px',
            padding: '4px 12px',
            fontSize: '0.72rem',
            fontFamily: "'Inter', sans-serif",
            color: '#9CA3AF',
            fontWeight: 500,
          }}>
            {stat}
          </span>
        ))}
      </div>

      {/* Prompt Textarea */}
      <textarea
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(124,58,237,0.25)',
          borderRadius: '16px',
          padding: '24px',
          fontFamily: "'Courier New', monospace",
          fontSize: '0.8rem',
          lineHeight: '1.8',
          minHeight: '500px',
          width: '100%',
          color: '#D1D5DB',
          resize: 'vertical',
          outline: 'none',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
        onFocus={e => {
          e.target.style.borderColor = 'rgba(124,58,237,0.45)'
          e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.06)'
        }}
        onBlur={e => {
          e.target.style.borderColor = 'rgba(124,58,237,0.25)'
          e.target.style.boxShadow = 'none'
        }}
      />

      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        gap: '10px',
        marginTop: '16px',
        flexWrap: 'wrap',
      }}>
        <button
          className="btn-gradient"
          onClick={handleCopy}
          style={{ height: '42px', borderRadius: '10px', fontSize: '0.82rem', padding: '0 18px' }}
        >
          {copied ? '✓ Copied!' : '📋 Copy Prompt'}
        </button>

        {[
          { label: '💜 Lovable', url: 'https://lovable.dev', bg: 'rgba(124,58,237,0.1)', border: 'rgba(124,58,237,0.25)', color: '#A78BFA' },
          { label: '⚡ Bolt',    url: 'https://bolt.new',    bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', color: '#F59E0B' },
          { label: '▲ v0',      url: 'https://v0.dev',      bg: 'rgba(255,255,255,0.05)', border: 'rgba(255,255,255,0.1)', color: '#F9FAFB' },
        ].map(({ label, url, bg, border, color }) => (
          <button
            key={label}
            onClick={() => window.open(url, '_blank')}
            style={{
              height: '42px',
              borderRadius: '10px',
              fontSize: '0.82rem',
              padding: '0 18px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s',
              background: bg,
              border: `1px solid ${border}`,
              color,
              fontFamily: "'Inter', sans-serif",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}
          >
            {label}
          </button>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <button
          onClick={onRestart}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#6B7280',
            fontSize: '0.8rem',
            cursor: 'pointer',
            transition: 'color 0.2s',
            fontFamily: "'Inter', sans-serif",
          }}
          onMouseEnter={e => { e.currentTarget.style.color = '#F9FAFB' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#6B7280' }}
        >
          ↺ Start Over
        </button>
      </div>
    </div>
  )
}
