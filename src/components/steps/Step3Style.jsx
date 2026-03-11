import { useState } from 'react'

const STYLES = [
  {
    id: 'apple', icon: '🍎', name: 'Apple',
    desc: 'Clean white, huge type, premium whitespace',
    fullGuide: 'Ultra-clean #ffffff background, -apple-system fonts, 80-120px section padding, headlines clamp(3rem,6vw,6rem), black + 1 accent, subtle drop shadows only, smooth scroll, premium restrained feel'
  },
  {
    id: 'google', icon: '🔵', name: 'Google',
    desc: 'Material 3, rounded cards, colorful, friendly',
    fullGuide: 'White #ffffff base, Material You colors, rounded corners 16-24px everywhere, card elevation shadows, Google Sans font style, blue #4285f4 and green #34a853 accents, high contrast, friendly'
  },
  {
    id: 'stripe', icon: '💳', name: 'Stripe',
    desc: 'Dark navy, glowing gradients, developer feel',
    fullGuide: 'Dark #0a0a1a background, white text, purple/indigo gradient mesh hero, glowing borders rgba(255,255,255,0.1), code snippet blocks, tight 12-column grid, developer trust aesthetic'
  },
  {
    id: 'linear', icon: '⚡', name: 'Linear',
    desc: 'Ultra dark, minimal, electric accent',
    fullGuide: 'Very dark #0f0f14 background, ultra-minimal, -1px letter-spacing, hairline borders rgba(255,255,255,0.08), electric #5e6ad2 accent, keyboard shortcut badges, information dense'
  },
  {
    id: 'vercel', icon: '▲', name: 'Vercel',
    desc: 'Pure black, stark white, mono precision',
    fullGuide: 'Pure #000000 background, pure #ffffff text, zero decoration, geist mono font, brutal stark contrast, neon glow hover states'
  },
  {
    id: 'airbnb', icon: '🏠', name: 'Airbnb',
    desc: 'Warm white, coral accent, photography-first',
    fullGuide: 'Warm white #fafaf8 background, coral #FF385C accent, rounded 12-16px corners, photography-first card layouts, circular humanistic font, search-bar prominent header, warm welcoming'
  },
  {
    id: 'notion', icon: '📄', name: 'Notion',
    desc: 'Off-white, editorial serif, calm, document',
    fullGuide: 'Warm off-white #fffdf9 background, Playfair Display serif + clean sans, 80px margins, subtle horizontal rules, muted palette, document-like hierarchy, focused reading'
  },
  {
    id: 'framer', icon: '🎨', name: 'Framer',
    desc: 'Bold gradients, motion-heavy, creative agency',
    fullGuide: 'Bold mesh gradients, CSS animations everywhere, creative agency feel, large overlapping elements, asymmetric layouts, bright accent on dark, scroll-triggered reveals on every section'
  }
]

const PREVIEWS = {
  apple: (
    <div style={{ background: 'white', height: '100%', padding: '10px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <div style={{ height: '10px', background: '#000', borderRadius: '2px', width: '70%' }} />
      <div style={{ height: '7px', background: '#333', borderRadius: '2px', width: '50%' }} />
      <div style={{ height: '6px', background: '#ccc', borderRadius: '2px', width: '90%' }} />
    </div>
  ),
  google: (
    <div style={{ background: 'white', height: '100%', padding: '8px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <div style={{ display: 'flex', gap: '4px' }}>
        {['#4285f4','#ea4335','#fbbc05','#34a853'].map(c => (
          <div key={c} style={{ height: '10px', flex: 1, background: c, borderRadius: '8px' }} />
        ))}
      </div>
      <div style={{ height: '7px', background: '#e0e0e0', borderRadius: '8px' }} />
      <div style={{ height: '6px', background: '#f0f0f0', borderRadius: '8px', width: '70%' }} />
    </div>
  ),
  stripe: (
    <div style={{ background: '#0a0a1a', height: '100%', padding: '8px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <div style={{ height: '14px', background: 'linear-gradient(90deg,#7C3AED,#A855F7)', borderRadius: '6px', boxShadow: '0 0 10px rgba(124,58,237,0.5)' }} />
      <div style={{ height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '3px' }} />
      <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', width: '70%' }} />
    </div>
  ),
  linear: (
    <div style={{ background: '#0f0f14', height: '100%', padding: '8px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)' }} />
      <div style={{ height: '8px', background: 'rgba(255,255,255,0.8)', borderRadius: '2px', width: '50%' }} />
      <div style={{ height: '1px', background: 'rgba(94,106,210,0.5)' }} />
      <div style={{ height: '5px', background: 'rgba(255,255,255,0.15)', borderRadius: '2px' }} />
    </div>
  ),
  vercel: (
    <div style={{ background: '#000', height: '100%', padding: '8px', display: 'flex', flexDirection: 'column', gap: '5px', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ height: '10px', background: 'white', borderRadius: '2px', width: '60%' }} />
      <div style={{ height: '7px', background: 'rgba(255,255,255,0.5)', borderRadius: '2px', width: '40%' }} />
    </div>
  ),
  airbnb: (
    <div style={{ background: '#fafaf8', height: '100%', padding: '8px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <div style={{ height: '14px', background: '#FF385C', borderRadius: '10px', width: '80%' }} />
      <div style={{ height: '6px', background: '#e0ddd7', borderRadius: '6px' }} />
      <div style={{ height: '6px', background: '#e0ddd7', borderRadius: '6px', width: '65%' }} />
    </div>
  ),
  notion: (
    <div style={{ background: '#fffdf9', height: '100%', padding: '8px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <div style={{ height: '9px', background: '#37352f', borderRadius: '2px', width: '60%' }} />
      <div style={{ height: '1px', background: '#e0ddd7' }} />
      <div style={{ height: '5px', background: '#aaa', borderRadius: '2px' }} />
      <div style={{ height: '5px', background: '#aaa', borderRadius: '2px', width: '80%' }} />
    </div>
  ),
  framer: (
    <div style={{ background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)', height: '100%', padding: '8px', display: 'flex', flexDirection: 'column', gap: '5px', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.25)', borderRadius: '50%', position: 'absolute' }} />
      <div style={{ width: '28px', height: '28px', background: 'rgba(255,255,255,0.45)', borderRadius: '8px', transform: 'rotate(20deg)' }} />
    </div>
  ),
}

export default function Step3Style({ onComplete }) {
  const [selected, setSelected] = useState(null)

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
        Choose your design inspiration
      </h2>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        color: '#9CA3AF',
        marginBottom: '24px',
        fontSize: '0.875rem',
      }}>
        Sets the overall look and feel of your app
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '10px',
        marginBottom: '24px',
      }}>
        {STYLES.map(style => {
          const isSelected = selected?.id === style.id
          return (
            <div
              key={style.id}
              onClick={() => setSelected(style)}
              style={{
                borderRadius: '12px',
                padding: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative',
                background: isSelected ? 'rgba(124,58,237,0.1)' : 'rgba(255,255,255,0.03)',
                border: isSelected
                  ? '1px solid rgba(124,58,237,0.45)'
                  : '1px solid rgba(255,255,255,0.06)',
                transform: isSelected ? 'translateY(-2px)' : 'translateY(0)',
                boxShadow: isSelected ? '0 0 20px rgba(124,58,237,0.15)' : 'none',
              }}
              onMouseEnter={e => {
                if (!isSelected) {
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                }
              }}
              onMouseLeave={e => {
                if (!isSelected) {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                }
              }}
            >
              {isSelected && (
                <div style={{
                  position: 'absolute', top: '8px', right: '8px',
                  width: '18px', height: '18px', borderRadius: '50%',
                  background: '#7C3AED', color: 'white',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.55rem', fontWeight: 700,
                  boxShadow: '0 0 8px rgba(124,58,237,0.5)',
                }}>
                  ✓
                </div>
              )}

              {/* Preview */}
              <div style={{
                height: '68px',
                borderRadius: '8px',
                overflow: 'hidden',
                marginBottom: '10px',
                position: 'relative',
              }}>
                {PREVIEWS[style.id]}
              </div>

              <div style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{style.icon}</div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '0.85rem',
                color: isSelected ? '#F9FAFB' : '#D1D5DB',
                marginBottom: '4px',
                letterSpacing: '-0.01em',
              }}>
                {style.name}
              </div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.7rem',
                color: '#6B7280',
                lineHeight: '1.4',
              }}>
                {style.desc}
              </div>
            </div>
          )
        })}
      </div>

      <button
        className="btn-gradient"
        onClick={() => onComplete(selected)}
        disabled={!selected}
        style={{ width: '100%', height: '52px', fontSize: '0.95rem' }}
      >
        Choose Color Palette →
      </button>
    </div>
  )
}
