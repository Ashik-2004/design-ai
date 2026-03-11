import { useState } from 'react'

const TOGGLES = [
  { id: 'animations',    label: 'Animations & transitions' },
  { id: 'darkmode',      label: 'Dark mode support' },
  { id: 'mobile',        label: 'Mobile first responsive' },
  { id: 'glassmorphism', label: 'Glassmorphism effects' },
  { id: 'pwa',           label: 'PWA support' },
  { id: 'auth',          label: 'User authentication' },
  { id: 'onboarding',    label: 'Onboarding flow' },
  { id: 'dashboard',     label: 'Dashboard & analytics' },
  { id: 'api',           label: 'API integration ready' },
  { id: 'a11y',          label: 'Accessibility WCAG 2.1' },
]

const FORMATS = [
  { id: 'react',  label: '⚛ React + Vite',    recommended: true },
  { id: 'next',   label: '▲ Next.js 14',       recommended: false },
  { id: 'html',   label: '📄 Plain HTML/CSS/JS', recommended: false },
  { id: 'vue',    label: '💚 Vue 3',            recommended: false },
  { id: 'svelte', label: '🧡 SvelteKit',        recommended: false },
]

function Toggle({ label, checked, onChange }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px 0',
      borderBottom: '1px solid rgba(255,255,255,0.04)',
    }}>
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '0.85rem',
        color: checked ? '#F9FAFB' : '#9CA3AF',
        fontWeight: checked ? 500 : 400,
        transition: 'color 0.2s',
      }}>
        {label}
      </span>
      <button
        className={`toggle-switch ${checked ? 'on' : 'off'}`}
        onClick={() => onChange(!checked)}
        aria-label={label}
      >
        <div className="toggle-thumb" />
      </button>
    </div>
  )
}

export default function Step5Options({ onComplete }) {
  const [toggles, setToggles] = useState({
    animations:    true,
    darkmode:      true,
    mobile:        true,
    glassmorphism: false,
    pwa:           false,
    auth:          true,
    onboarding:    false,
    dashboard:     false,
    api:           true,
    a11y:          true,
  })
  const [format, setFormat] = useState('react')
  const [notes, setNotes]   = useState('')

  const handleToggle = (id) => (val) => {
    setToggles(prev => ({ ...prev, [id]: val }))
  }

  const handleComplete = () => {
    const enabledToggles = TOGGLES.filter(t => toggles[t.id]).map(t => t.label)
    onComplete({ toggles: enabledToggles, format, notes })
  }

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
        Fine-tune your build
      </h2>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        color: '#9CA3AF',
        marginBottom: '24px',
        fontSize: '0.875rem',
      }}>
        Select everything you need included in the prompt
      </p>

      {/* Feature Toggles */}
      <span className="vp-label">Features to include</span>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '0 40px',
        marginBottom: '28px',
      }}>
        {TOGGLES.map(t => (
          <Toggle
            key={t.id}
            label={t.label}
            checked={toggles[t.id]}
            onChange={handleToggle(t.id)}
          />
        ))}
      </div>

      {/* Output Format */}
      <span className="vp-label" style={{ marginBottom: '12px' }}>Preferred framework</span>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginBottom: '28px',
      }}>
        {FORMATS.map(f => (
          <button
            key={f.id}
            className={`radio-card ${format === f.id ? 'selected' : ''}`}
            onClick={() => setFormat(f.id)}
          >
            {f.label}
            {f.recommended && (
              <span style={{
                background: 'rgba(124,58,237,0.15)',
                border: '1px solid rgba(124,58,237,0.25)',
                color: '#A78BFA',
                padding: '2px 8px',
                borderRadius: '999px',
                fontSize: '0.62rem',
                fontWeight: 600,
                marginLeft: '4px',
                fontFamily: "'Inter', sans-serif",
              }}>
                recommended
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Extra Notes */}
      <span className="vp-label">Any extra requirements? (optional)</span>
      <textarea
        className="vp-textarea"
        value={notes}
        onChange={e => setNotes(e.target.value)}
        placeholder="e.g. Must use Supabase, needs Stripe payments, admin panel, works offline..."
        style={{ height: '80px', fontSize: '0.88rem' }}
      />

      <button
        className="btn-gradient"
        onClick={handleComplete}
        style={{
          marginTop: '24px',
          width: '100%',
          height: '56px',
          fontSize: '0.98rem',
        }}
      >
        ⚡ Generate Final Prompt →
      </button>
    </div>
  )
}
