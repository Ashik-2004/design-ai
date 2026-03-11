import { useState, useEffect } from 'react'
import { callGroq } from '../../utils/callGroq'
import { useToast } from '../../context/ToastContext'

const LOADING_STEPS = [
  'Understanding your idea...',
  'Writing product requirements...',
  'Selecting best tech stack...',
  'Mapping user personas...',
  'Defining data models...',
]

const SYSTEM_PROMPT = `You are a senior product manager and solutions architect. Analyse the user's app idea and return ONLY a valid JSON object. No markdown. No fences. No explanation. Pure JSON only. Use this structure:
{
  "appName": "string",
  "tagline": "string",
  "problemStatement": "string",
  "targetUsers": [{"persona": "string","description": "string"}],
  "coreFeatures": [{"name": "string","description": "string","priority": "must|should|nice"}],
  "pages": [{"name": "string","purpose": "string"}],
  "techStack": {
    "frontend": {"name": "string","reason": "string"},
    "backend": {"name": "string","reason": "string"},
    "database": {"name": "string","reason": "string"},
    "auth": {"name": "string","reason": "string"},
    "hosting": {"name": "string","reason": "string"},
    "extras": [{"name": "string","reason": "string"}]
  },
  "dataModels": [{"name": "string","fields": ["string"]}],
  "userFlow": ["string"]
}`

const PRIORITY_CONFIG = {
  must:   { bg: 'rgba(239,68,68,0.12)',  color: '#EF4444', border: 'rgba(239,68,68,0.25)' },
  should: { bg: 'rgba(245,158,11,0.12)', color: '#F59E0B', border: 'rgba(245,158,11,0.25)' },
  nice:   { bg: 'rgba(255,255,255,0.05)', color: '#6B7280', border: 'rgba(255,255,255,0.1)' },
}

const TECH_EMOJIS = {
  frontend: '⚛️', backend: '⚙️', database: '🗄️', auth: '🔐', hosting: '☁️',
}

export default function Step2PRD({ idea, onComplete }) {
  const { showToast } = useToast()
  const [loading, setLoading]     = useState(true)
  const [loadingIdx, setLoadingIdx] = useState(0)
  const [prd, setPrd]             = useState(null)
  const [activeTab, setActiveTab] = useState(0)
  const [error, setError]         = useState(null)

  useEffect(() => {
    let interval
    const generate = async () => {
      interval = setInterval(() => {
        setLoadingIdx(prev => Math.min(prev + 1, LOADING_STEPS.length - 1))
      }, 800)

      try {
        const raw = await callGroq(SYSTEM_PROMPT, `App idea: ${idea}`)
        const parsed = JSON.parse(raw.trim())
        setPrd(parsed)
        showToast('✦ PRD generated!', 'success')
      } catch (err) {
        if (err.status === 429) showToast('⚠ Rate limited — wait 10s', 'warning')
        else if (err.status === 401) showToast('✗ Invalid API key', 'error')
        else showToast('✗ Something went wrong', 'error')
        setError(err.message)
      } finally {
        setLoading(false)
        clearInterval(interval)
      }
    }
    generate()
    return () => clearInterval(interval)
  }, [idea])

  if (loading) {
    return (
      <div style={{ padding: '20px 0' }}>
        {LOADING_STEPS.map((step, idx) => (
          <div key={step} style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            marginBottom: '10px', padding: '10px 14px',
            borderRadius: '10px',
            background: idx <= loadingIdx ? 'rgba(124,58,237,0.06)' : 'transparent',
            transition: 'background 0.3s',
          }}>
            <span style={{
              fontSize: '0.85rem',
              color: idx < loadingIdx ? '#10B981' : idx === loadingIdx ? '#F9FAFB' : '#6B7280',
              minWidth: '20px',
              display: 'inline-block',
            }}>
              {idx < loadingIdx ? (
                <span style={{ animation: 'tickIn 0.3s ease', display: 'inline-block' }}>✓</span>
              ) : idx === loadingIdx ? (
                <span style={{ display: 'inline-block' }} className="animate-spin-slow">⟳</span>
              ) : '○'}
            </span>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.85rem',
              fontWeight: idx === loadingIdx ? 500 : 400,
              color: idx < loadingIdx ? '#10B981' : idx === loadingIdx ? '#F9FAFB' : '#6B7280',
            }}>
              {step}
            </span>
          </div>
        ))}
      </div>
    )
  }

  if (error && !prd) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 0' }}>
        <div style={{ fontSize: '2rem', marginBottom: '12px' }}>⚠️</div>
        <p style={{ color: '#EF4444', fontFamily: "'Inter', sans-serif", fontWeight: 500 }}>{error}</p>
        <p style={{ color: '#6B7280', fontSize: '0.82rem', marginTop: '8px', fontFamily: "'Inter', sans-serif" }}>
          Check your API key in the header and try again.
        </p>
      </div>
    )
  }

  return (
    <div>
      {/* Tabs */}
      <div className="tabs-bar">
        {['📋 PRD', '⚙️ Tech Stack', '🗄️ Data Models'].map((tab, i) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === i ? 'active' : ''}`}
            onClick={() => setActiveTab(i)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TAB 1 — PRD */}
      {activeTab === 0 && (
        <div>
          <div style={{ marginBottom: '28px' }}>
            <h1 style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 800,
              fontSize: '1.7rem',
              color: '#F9FAFB',
              marginBottom: '6px',
              letterSpacing: '-0.035em',
            }}>
              {prd.appName}
            </h1>
            <p style={{ fontStyle: 'italic', color: '#9CA3AF', fontFamily: "'Inter', sans-serif", fontSize: '0.9rem' }}>
              {prd.tagline}
            </p>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <span className="vp-label">Problem</span>
            <p style={{ fontFamily: "'Inter', sans-serif", color: '#D1D5DB', lineHeight: '1.7', fontSize: '0.9rem' }}>
              {prd.problemStatement}
            </p>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <span className="vp-label">Target Users</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {prd.targetUsers?.map((u, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '12px',
                  padding: '14px',
                  minWidth: '190px',
                  flex: '1',
                }}>
                  <div style={{ fontSize: '1.3rem', marginBottom: '6px' }}>
                    {['🧑‍💼', '👩‍💻', '🧑‍🎨', '👩‍🏫'][i % 4]}
                  </div>
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    color: '#F9FAFB',
                    marginBottom: '4px',
                    letterSpacing: '-0.01em',
                  }}>
                    {u.persona}
                  </div>
                  <div style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.75rem',
                    color: '#9CA3AF',
                    lineHeight: 1.5,
                  }}>
                    {u.description}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <span className="vp-label">Core Features</span>
            <div style={{ overflowX: 'auto' }}>
              <table className="vp-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Description</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {prd.coreFeatures?.map((f, i) => {
                    const pc = PRIORITY_CONFIG[f.priority] || PRIORITY_CONFIG.nice
                    return (
                      <tr key={i}>
                        <td style={{ fontWeight: 600, fontFamily: "'Inter', sans-serif", fontSize: '0.83rem', color: '#F9FAFB' }}>
                          {f.name}
                        </td>
                        <td style={{ color: '#9CA3AF', fontSize: '0.82rem' }}>{f.description}</td>
                        <td>
                          <span style={{
                            background: pc.bg,
                            color: pc.color,
                            border: `1px solid ${pc.border}`,
                            padding: '3px 10px',
                            borderRadius: '999px',
                            fontSize: '0.68rem',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            fontFamily: "'Inter', sans-serif",
                            letterSpacing: '0.02em',
                          }}>
                            {f.priority}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <span className="vp-label">Pages</span>
            {prd.pages?.map((p, i) => (
              <div key={i} style={{
                padding: '10px 0',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                display: 'flex',
                gap: '12px',
              }}>
                <span style={{
                  color: '#7C3AED',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  minWidth: '20px',
                }}>
                  {i + 1}.
                </span>
                <div>
                  <span style={{ fontWeight: 600, fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', color: '#F9FAFB' }}>
                    {p.name}
                  </span>
                  <span style={{ color: '#9CA3AF', fontSize: '0.82rem', marginLeft: '8px' }}>
                    — {p.purpose}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: '8px' }}>
            <span className="vp-label">User Flow</span>
            <div style={{ overflowX: 'auto', paddingBottom: '8px' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', minWidth: 'max-content' }}>
                {prd.userFlow?.map((step, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                      background: 'rgba(124,58,237,0.12)',
                      border: '1px solid rgba(124,58,237,0.25)',
                      color: '#A78BFA',
                      padding: '5px 12px',
                      borderRadius: '999px',
                      fontSize: '0.73rem',
                      whiteSpace: 'nowrap',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                    }}>
                      {step}
                    </span>
                    {i < prd.userFlow.length - 1 && (
                      <span style={{ color: '#6B7280', fontSize: '0.7rem' }}>→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2 — Tech Stack */}
      {activeTab === 1 && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
            {['frontend','backend','database','auth','hosting'].map(key => {
              const item = prd.techStack?.[key]
              if (!item) return null
              return (
                <div key={key} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '12px',
                  padding: '16px',
                }}>
                  <span className="vp-label" style={{ marginBottom: '8px' }}>{key}</span>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <span style={{ fontSize: '1.4rem' }}>{TECH_EMOJIS[key]}</span>
                    <div>
                      <div style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        color: '#F9FAFB',
                        marginBottom: '4px',
                        letterSpacing: '-0.01em',
                      }}>
                        {item.name}
                      </div>
                      <div style={{
                        fontSize: '0.73rem',
                        color: '#9CA3AF',
                        fontFamily: "'Inter', sans-serif",
                        lineHeight: 1.5,
                      }}>
                        {item.reason}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {prd.techStack?.extras?.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <span className="vp-label">Extras</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {prd.techStack.extras.map((e, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '10px',
                    padding: '12px 14px',
                    display: 'flex',
                    gap: '10px',
                    alignItems: 'flex-start',
                  }}>
                    <span style={{ fontSize: '1.1rem' }}>🔧</span>
                    <div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: '0.83rem', color: '#F9FAFB' }}>
                        {e.name}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#9CA3AF', fontFamily: "'Inter', sans-serif" }}>{e.reason}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <span className="vp-label">Stack Summary</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
              {['frontend','backend','database','auth','hosting'].map((key, i, arr) => {
                const item = prd.techStack?.[key]
                if (!item) return null
                return (
                  <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{
                      background: 'rgba(124,58,237,0.1)',
                      border: '1px solid rgba(124,58,237,0.25)',
                      color: '#A78BFA',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      fontSize: '0.73rem',
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 500,
                    }}>
                      {item.name}
                    </span>
                    {i < arr.length - 1 && <span style={{ color: '#6B7280', fontSize: '0.7rem' }}>→</span>}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3 — Data Models */}
      {activeTab === 2 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {prd.dataModels?.map((model, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.03)',
              borderLeft: '2px solid #7C3AED',
              borderRadius: '0 10px 10px 0',
              padding: '14px 16px',
            }}>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: '0.9rem',
                color: '#F9FAFB',
                marginBottom: '10px',
                letterSpacing: '-0.01em',
              }}>
                {model.name}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {model.fields?.map((field, j) => (
                  <div key={j} style={{
                    fontSize: '0.73rem',
                    color: '#9CA3AF',
                    fontFamily: "'Inter', monospace",
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}>
                    <span style={{ color: '#7C3AED', fontSize: '0.55rem' }}>▸</span>
                    {field}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CTA */}
      <button
        className="btn-gradient"
        onClick={() => onComplete(prd)}
        style={{ marginTop: '28px', width: '100%', height: '52px', fontSize: '0.95rem' }}
      >
        Choose Design Style →
      </button>
    </div>
  )
}
