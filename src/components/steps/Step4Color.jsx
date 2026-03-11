import { useState } from 'react'

const COLORS = [
  {
    id: 'monochrome', name: 'Monochrome',
    colors: ['#000000','#333333','#888888','#cccccc','#ffffff'],
    mood: 'Clean, professional, timeless',
    hexValues: '#000000, #333333, #666666, #cccccc, #ffffff'
  },
  {
    id: 'violet', name: 'Violet',
    colors: ['#1e1b4b','#4c1d95','#7C3AED','#A78BFA','#ede9fe'],
    mood: 'Creative, bold, modern',
    hexValues: '#1e1b4b, #4c1d95, #7C3AED, #A78BFA, #ede9fe'
  },
  {
    id: 'rose', name: 'Rose',
    colors: ['#4a0020','#9f1239','#f43f5e','#fb7185','#fff0f3'],
    mood: 'Warm, energetic, playful',
    hexValues: '#4a0020, #9f1239, #f43f5e, #fb7185, #fff0f3'
  },
  {
    id: 'teal', name: 'Teal',
    colors: ['#042f2e','#065f46','#10B981','#34d399','#ecfeff'],
    mood: 'Fresh, trustworthy, calm',
    hexValues: '#042f2e, #065f46, #10B981, #34d399, #ecfeff'
  },
  {
    id: 'amber', name: 'Amber',
    colors: ['#451a03','#92400e','#F59E0B','#fcd34d','#fffbeb'],
    mood: 'Warm, premium, inviting',
    hexValues: '#451a03, #92400e, #F59E0B, #fcd34d, #fffbeb'
  },
  {
    id: 'neon', name: 'Neon',
    colors: ['#000000','#0d0d0d','#39ff14','#00f0ff','#ff00ff'],
    mood: 'Futuristic, bold, electric',
    hexValues: '#000000, #0d0d0d, #39ff14, #00f0ff, #ff00ff'
  },
  {
    id: 'midnight', name: 'Midnight',
    colors: ['#0f172a','#1e3a5f','#3b82f6','#93c5fd','#e0f2fe'],
    mood: 'Professional, calm, trustworthy',
    hexValues: '#0f172a, #1e3a5f, #3b82f6, #93c5fd, #e0f2fe'
  },
  {
    id: 'forest', name: 'Forest',
    colors: ['#052e16','#14532d','#16a34a','#86efac','#f0fdf4'],
    mood: 'Natural, sustainable, fresh',
    hexValues: '#052e16, #14532d, #16a34a, #86efac, #f0fdf4'
  }
]

export default function Step4Color({ onComplete }) {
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
        Choose your color palette
      </h2>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        color: '#9CA3AF',
        marginBottom: '24px',
        fontSize: '0.875rem',
      }}>
        Sets the mood and brand feel of your app
      </p>

      {/* Scrollable Row */}
      <div style={{
        display: 'flex',
        overflowX: 'auto',
        gap: '10px',
        paddingBottom: '12px',
        marginBottom: '24px',
        scrollbarWidth: 'thin',
      }}>
        {COLORS.map(palette => {
          const isSelected = selected?.id === palette.id
          return (
            <div
              key={palette.id}
              onClick={() => setSelected(palette)}
              style={{
                minWidth: '168px',
                background: isSelected ? 'rgba(124,58,237,0.1)' : 'rgba(255,255,255,0.03)',
                border: isSelected ? '1px solid rgba(124,58,237,0.4)' : '1px solid rgba(255,255,255,0.06)',
                borderRadius: '14px',
                padding: '16px 18px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                transform: isSelected ? 'translateY(-2px)' : 'scale(1)',
                position: 'relative',
                flexShrink: 0,
                boxShadow: isSelected ? '0 0 20px rgba(124,58,237,0.12)' : 'none',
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
                  e.currentTarget.style.transform = 'scale(1)'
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

              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '0.85rem',
                color: '#F9FAFB',
                marginBottom: '10px',
                letterSpacing: '-0.01em',
              }}>
                {palette.name}
              </div>

              {/* Color swatches */}
              <div style={{ display: 'flex', gap: '5px', marginBottom: '8px' }}>
                {palette.colors.map((c, i) => (
                  <div key={i} style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: c,
                    border: '1px solid rgba(255,255,255,0.1)',
                    flexShrink: 0,
                  }} />
                ))}
              </div>

              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.7rem',
                color: '#9CA3AF',
                lineHeight: 1.4,
              }}>
                {palette.mood}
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
        Set Extra Options →
      </button>
    </div>
  )
}
